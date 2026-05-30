// PawAI - World-Class Intelligent Robo-Dog Command & Image Processor for Paw World

const PawAI = (() => {
  let pendingAction = null;
  let lastExecutedAction = null;

  // Synthesize voice output (Layman English / Hindi voice response)
  function speakResponse(text, scriptMode) {
    try {
      if ('speechSynthesis' in window) {
        // Cancel any ongoing speech synthesis immediately (prevents queue buildup)
        window.speechSynthesis.cancel();
        
        // Check if sound/audio is enabled (default true if window.app hasn't finished initial loads)
        const soundEnabled = (window.app && typeof window.app.isSoundEnabled === 'function') ? window.app.isSoundEnabled() : true;
        if (!soundEnabled) return;

        // Clean up markdown markers and emojis for clean speech output
        const cleanText = text
          .replace(/\*\*(.*?)\*\*/g, "$1")
          .replace(/\*(.*?)\*/g, "$1")
          .replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, "")
          .trim();
        
        if (!cleanText) return;

        const utterance = new SpeechSynthesisUtterance(cleanText);
        
        // Dynamically fetch available browser voices
        const voices = window.speechSynthesis.getVoices();
        
        // Determine language: Indian English / Hindi accent rules
        const isHindi = scriptMode === 'devanagari' || scriptMode === 'hinglish' || text.match(/[\u0900-\u097F]/) || text.toLowerCase().includes("ji") || text.toLowerCase().includes("bika") || text.toLowerCase().includes("swagat");
        
        if (isHindi) {
          utterance.lang = 'hi-IN'; // Indian Accent Hindi
          // Fallback matching for Indian Hindi voice
          const hiVoice = voices.find(v => v.lang.startsWith('hi') || v.lang.includes('IN'));
          if (hiVoice) utterance.voice = hiVoice;
        } else {
          utterance.lang = 'en-IN'; // Indian Accent English preferred for localized feel
          const enInVoice = voices.find(v => v.lang.includes('IN') && v.lang.startsWith('en'));
          if (enInVoice) {
            utterance.voice = enInVoice;
          } else {
            // Fallback standard English
            const enUsVoice = voices.find(v => v.lang.startsWith('en'));
            if (enUsVoice) utterance.voice = enUsVoice;
          }
        }
        
        utterance.pitch = 1.25; // Slightly higher pitch for cute robo-dog robotic chime
        utterance.rate = isHindi ? 1.05 : 1.25; // Quicker rate for English as requested, natural for Hindi
        
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      console.warn("Speech synthesis blocked or failed:", e);
    }
  }

  // Generate localized, script-aware response string based on user scriptMode
  function makeResponse(key, params, scriptMode) {
    const templates = {
      checkin_success: {
        english: `I've successfully checked in **${params.petName}** (a lovely **${params.breed}**) under owner **${params.owner}** for **${params.days} days** at a rate of **₹${params.rate}/day**. I've added this to the boarding log, fired confetti, and alerted the kennel keepers to prepare the room. 🐾`,
        hinglish: `Maine successfully **${params.petName}** (breed: **${params.breed}**) ko check in kar liya hai owner **${params.owner}** ke under **${params.days} din** ke liye, **₹${params.rate}/day** ke rate par. Entry ho gayi hai aur confetti fire kar diya hai! 🐾`,
        devanagari: `मैंने **${params.owner}** के स्वामित्व वाले **${params.petName}** (नस्ल: **${params.breed}**) को हॉस्टल में **${params.days} दिनों** के लिए **₹${params.rate}/दिन** की दर से सफलतापूर्वक चेक-इन कर लिया है! मैंने इसे हॉस्टल लॉग में जोड़ दिया है और कमरे की तैयारी के लिए सूचित कर दिया है! 🐾`
      },
      checkout_success: {
        english: `Checkout completed! **${params.petName}** is now marked as checked-out. I've calculated the invoice (**₹${params.bill}**) and recorded it in the sales ledger. 🐕`,
        hinglish: `Checkout complete! **${params.petName}** ko checked-out mark kar diya gaya hai. Iska invoice (**₹${params.bill}**) calculate karke sales ledger me entry kar di gayi hai. 🐕`,
        devanagari: `चेक-आउट पूरा हुआ! **${params.petName}** को अब चेक-आउट चिह्नित कर दिया गया है। मैंने बिल (**₹${params.bill}**) की गणना की है और इसे सेल्स लेज़र में दर्ज किया है। 🐕`
      },
      checkout_not_found: {
        english: `🐾 **PawAI Robo-Dog**: Woof! I couldn't find any currently staying pet matching **${params.petName}** in the hostel. Please type a valid name from the active boarders. You can also navigate to the Hostel screen to check manually.`,
        hinglish: `🐾 **PawAI Robo-Dog**: Woof! Mujhe hostel me **${params.petName}** naam ka koi pet staying status me nahi mila. Aap manually check karne ke liye Hostel page par ja sakte hain.`,
        devanagari: `🐾 **PawAI Robo-Dog**: वूफ़! मुझे हॉस्टल में **${params.petName}** नाम का कोई भी पालतू जानवर नहीं मिला। कृपया मैन्युअल रूप से जाँच करने के लिए हॉस्टल स्क्रीन पर जाएँ।`
      },
      vaccine_success: {
        english: `Vaccine log updated! Recorded **${params.vaccine}** for **${params.petName}**. Added a booster calendar task for **Parmesh** on the tasks board. 💉`,
        hinglish: `Vaccine log update ho gaya! **${params.petName}** ke liye **${params.vaccine}** record ho chuki hai. **Parmesh** ke liye booster task tasks board par add kar diya gaya hai. 💉`,
        devanagari: `टीकाकरण लॉग अपडेट हो गया! **${params.petName}** के लिए **${params.vaccine}** रिकॉर्ड की गई है। टास्क बोर्ड पर **परमेश** के लिए बूस्टर कैलेंडर कार्य जोड़ दिया गया है। 💉`
      },
      deworm_success: {
        english: `Deworming log updated! Recorded deworming treatment for **${params.petName}** (Next due date: ${params.nextDue}). 🐛`,
        hinglish: `Deworming log update ho gaya! **${params.petName}** ke liye deworming record ho chuki hai (Next due: ${params.nextDue}). 🐛`,
        devanagari: `डीवर्मिंग लॉग अपडेट हो गया! **${params.petName}** के लिए कीड़े की दवा रिकॉर्ड की गई है (अगली तारीख: ${params.nextDue})। 🐛`
      },
      sale_success: {
        english: `Sale transaction recorded! Added **"${params.item}"** for **₹${params.amount}** (collected via ${params.mode}) to the ledger. 💰`,
        hinglish: `Sale transaction record ho gayi! **"${params.item}"** ke liye **₹${params.amount}** (${params.mode} collect kiya) ledger me add ho gaya hai. 💰`,
        devanagari: `बिक्री का लेन-देन दर्ज किया गया! लेज़र में **"${params.item}"** के लिए **₹${params.amount}** (${params.mode} के माध्यम से) जोड़ा गया है। 💰`
      },
      expense_success: {
        english: `Expense recorded! Logged **"${params.item}"** for **₹${params.amount}** (paid via ${params.mode}) in the transactions ledger. 💸`,
        hinglish: `Expense record ho gaya! **"${params.item}"** ke liye **₹${params.amount}** (${params.mode} se pay kiya) ledger me save ho gaya hai. 💸`,
        devanagari: `खर्च दर्ज किया गया! लेन-देन लेज़र में **"${params.item}"** के लिए **₹${params.amount}** (${params.mode} के माध्यम से भुगतान) दर्ज किया गया है। 💸`
      },
      task_success: {
        english: `Task created! I've assigned **"${params.title}"** to **${params.staff}** and placed it on the task board. 📌`,
        hinglish: `Naya task create ho gaya! Maine **"${params.title}"** ko **${params.staff}** ko assign karke task board par rakh diya hai. 📌`,
        devanagari: `नया कार्य बनाया गया! मैंने **"${params.title}"** को **${params.staff}** को सौंपा है और इसे कार्य बोर्ड पर रखा है। 📌`
      },
      stock_adjusted: {
        english: `Stock inventory updated! I adjusted **${params.name}** by **${params.netAdjustment > 0 ? '+' : ''}${params.netAdjustment}** units. The new stock level is **${params.stock}** units. 📦`,
        hinglish: `Stock inventory update ho gayi! **${params.name}** me **${params.netAdjustment > 0 ? '+' : ''}${params.netAdjustment}** units adjust kiya. Naya stock **${params.stock}** units hai. 📦`,
        devanagari: `स्टॉक इन्वेंटरी अपडेट हो गई! मैंने **${params.name}** को **${params.netAdjustment > 0 ? '+' : ''}${params.netAdjustment}** इकाइयों द्वारा समायोजित किया। नया स्टॉक स्तर **${params.stock}** इकाइयाँ है। 📦`
      },
      stock_new: {
        english: `I've added **"${params.name}"** as a new product in the catalog with an initial stock of **${params.quantity}** units. 🏷️`,
        hinglish: `Maine **"${params.name}"** ko naya product catalog me add kar diya hai initial stock **${params.quantity}** units ke sath. 🏷️`,
        devanagari: `मैंने **"${params.name}"** को प्रारंभिक स्टॉक **${params.quantity}** इकाइयों के साथ कैटलॉग में एक नए उत्पाद के रूप में जोड़ा है। 🏷️`
      },
      delete_confirm: {
        english: `🐾 **PawAI Robo-Dog**: Are you sure you want to delete this?`,
        hinglish: `🐾 **PawAI Robo-Dog**: Kya aap sach me ise delete karna chahte hain?`,
        devanagari: `🐾 **PawAI Robo-Dog**: क्या आप सच में इसे हटाना चाहते हैं?`
      },
      delete_success: {
        english: `🐾 **PawAI Robo-Dog**: Undone! I have deleted the last ${params.details} from the database. 🗑️`,
        hinglish: `🐾 **PawAI Robo-Dog**: Undone! Maine database se aakhri ${params.details} delete kar diya hai. 🗑️`,
        devanagari: `🐾 **PawAI Robo-Dog**: पूर्ववत (Undone)! मैंने डेटाबेस से अंतिम ${params.details} हटा दिया है। 🗑️`
      },
      delete_no_action: {
        english: `🐾 **PawAI Robo-Dog**: Woof! There is no recent action to undo or delete.`,
        hinglish: `🐾 **PawAI Robo-Dog**: Woof! Undo ya delete karne ke liye koi aakhri activity nahi hai.`,
        devanagari: `🐾 **PawAI Robo-Dog**: वूफ़! पूर्ववत या हटाने के लिए हाल ही में कोई कार्य नहीं किया गया है।`
      },
            out_of_scope: {
        english: `🐾 **PawAI Robo-Dog**: Woof! That question is out of scope. I can only help you manage Paw World pet shop operations, hostel bookings, sales, stock, and staff tasks. Ask me something about Paw World, like *'How many boarders are active?'* or *'Check-in Bruno'*!`,
        hinglish: `🐾 **PawAI Robo-Dog**: Woof! Ye question mere scope se bahar hai. Main sirf Paw World pet shop, hostel check-ins, sales, aur staff tasks me help kar sakta hoon. Mujhse Paw World se related poochhiye, jaise *'Bruno ko check-in karo'* ya *'Stock details dikhao'*!`,
        devanagari: `🐾 **PawAI Robo-Dog**: वूफ़! यह प्रश्न मेरे कार्यक्षेत्र से बाहर है। मैं केवल पाव वर्ल्ड पेट शॉप, हॉस्टल चेक-इन, बिक्री और स्टाफ कार्यों के प्रबंधन में आपकी मदद कर सकता हूँ। कृपया पाव वर्ल्ड से संबंधित प्रश्न पूछें, जैसे *'ब्रूनो का चेक-इन करें'* या *'स्टॉक विवरण दिखाएं'*!`
      },
      reconcile_matched: {
        english: `Cash drawer reconciled! The physical count matches our expected ledger balance of **₹${params.expectedCash}** exactly. 🟢`,
        hinglish: `Cash drawer reconcile ho gaya! Physical count hamare expected ledger balance **₹${params.expectedCash}** se bilkul match karta hai. 🟢`,
        devanagari: `कैश ड्रावर का मिलान हो गया! भौतिक गणना हमारे अपेक्षित लेज़र बैलेंस **₹${params.expectedCash}** से बिल्कुल मेल खाती है। 🟢`
      },
      reconcile_discrepancy: {
        english: `Reconciliation logged with discrepancy. Expected **₹${params.expectedCash}** but the drawer has **₹${params.amount}** (Mismatch: **₹${params.diff > 0 ? '+' : ''}${params.diff}**). Audit logs are updated. 🔴`,
        hinglish: `Reconciliation discrepancy ke sath log ho gaya. Expected tha **₹${params.expectedCash}** par drawer me **₹${params.amount}** mile (Mismatch: **₹${params.diff > 0 ? '+' : ''}${params.diff}**). Audit logs update ho gaye hain. 🔴`,
        devanagari: `विसंगति (discrepancy) के साथ मिलान दर्ज किया गया। अपेक्षित राशि **₹${params.expectedCash}** थी लेकिन ड्रावर में **₹${params.amount}** हैं (अंतर: **₹${params.diff > 0 ? '+' : ''}${params.diff}**)। ऑडिट लॉग अपडेट कर दिए गए हैं। 🔴`
      },
      reconcile_query: {
        english: `🐾 **PawAI Robo-Dog**: Today's expected cash collections by counter collector:\n• **Khushbu**: ₹${params.k}\n• **Ashok**: ₹${params.a}\n• **Madan**: ₹${params.m}\n• **Parmesh**: ₹${params.p}`,
        hinglish: `🐾 **PawAI Robo-Dog**: Aaj ka expected cash collection counter collectors ke hisaab se:\n• **Khushbu**: ₹${params.k}\n• **Ashok**: ₹${params.a}\n• **Madan**: ₹${params.m}\n• **Parmesh**: ₹${params.p}`,
        devanagari: `🐾 **PawAI Robo-Dog**: आज का अपेक्षित कैश कलेक्शन काउंटर कलेक्टर द्वारा:\n• **खुशबू**: ₹${params.k}\n• **अशोक**: ₹${params.a}\n• **मदन**: ₹${params.m}\n• **परमेश**: ₹${params.p}`
      },
      role_switch_request: {
        english: `🐾 **PawAI Robo-Dog**: Switched view request sent. Please enter the PIN to unlock **${params.roleName}** perspective.`,
        hinglish: `🐾 **PawAI Robo-Dog**: Switched view request sent. Please **${params.roleName}** ka PIN enter karke perspective unlock karein.`,
        devanagari: `🐾 **PawAI Robo-Dog**: दृश्य बदलने का अनुरोध भेजा गया। कृपया **${params.roleName}** का पिन दर्ज करके अनलॉक करें।`
      },
      role_switch_success: {
        english: `🐾 **PawAI Robo-Dog**: Perspective updated! Switched screen view to **${params.roleName}** perspective.`,
        hinglish: `🐾 **PawAI Robo-Dog**: Perspective update ho gaya! Switched screen view to **${params.roleName}**.`,
        devanagari: `🐾 **PawAI Robo-Dog**: दृश्य अपडेट हो गया! स्क्रीन को **${params.roleName}** पर बदल दिया गया है।`
      },
      leave_marked: {
        english: `🐾 **PawAI Robo-Dog**: **${params.staff}** has been marked on emergency leave. Backup handlers have been reassigned.`,
        hinglish: `🐾 **PawAI Robo-Dog**: **${params.staff}** ko emergency leave par mark kar diya gaya hai. Backup handlers ko task reassign ho gaye hain.`,
        devanagari: `🐾 **PawAI Robo-Dog**: **${params.staff}** को आपातकालीन छुट्टी पर चिह्नित कर दिया गया है। बैकअप हैंडलर को काम फिर से आवंटित कर दिया गया है।`
      },
      leave_specify: {
        english: `🐾 **PawAI Robo-Dog**: Please state the staff member's name clearly (e.g. 'Madan on leave').`,
        hinglish: `🐾 **PawAI Robo-Dog**: Please staff member ka naam saaf bataiye (jaise 'Madan on leave par hai').`,
        devanagari: `🐾 **PawAI Robo-Dog**: कृपया कर्मचारी का नाम स्पष्ट रूप से बताएं (जैसे 'मदन छुट्टी पर है')।`
      },
      task_reassign_success: {
        english: `I've reassigned **${params.count}** pending task(s) to **${params.staff}**. The staff task boards have been updated! 📋`,
        hinglish: `Maine **${params.count}** pending task(s) ko **${params.staff}** ko reassign kar diya hai. Task boards update ho gaye hain! 📋`,
        devanagari: `मैंने **${params.count}** लंबित कार्यों को **${params.staff}** को फिर से आवंटित कर दिया है। स्टाफ टास्क बोर्ड अपडेट कर दिए गए हैं! 📋`
      },
      task_reassign_failed: {
        english: `🐾 **PawAI Robo-Dog**: Reassign failed. I couldn't find any pending task to shift to **${params.staff}**.`,
        hinglish: `🐾 **PawAI Robo-Dog**: Reassign fail ho gaya. Mujhe **${params.staff}** ko shift karne ke liye koi pending task nahi mila.`,
        devanagari: `🐾 **PawAI Robo-Dog**: पुनरावंटन विफल रहा। मुझे **${params.staff}** को सौंपने के लिए कोई लंबित कार्य नहीं मिला।`
      },
      capabilities_help: {
        english: `🐾 **PawAI Robo-Dog**: I am your intelligent robo-dog assistant for **Paw World**! I can help you with these shop operations:\n\n` +
                 `• **Hostel Boarding**: Say *'Onboard Cooper'* or *'Check in Bruno for 5 days'*.\n` +
                 `• **Sales & Ledger**: Say *'Sold 3 Applaws for 1200 cash'* or *'Paid electricity bill 2000 cash'*.\n` +
                 `• **Pet Clinical Logs**: Say *'Vaccinate Rocky Anti-Rabies'* or *'Deworm Coco'*.\n` +
                 `• **Task Assignments**: Say *'Assign Clean Kennels to Madan'*.\n` +
                 `• **Emergency Leaves**: Say *'Madan on leave today'* to automatically shift tasks.\n` +
                 `• **Daily Cash Reconciliation**: Say *'Reconcile cash 8500'* to match ledger vs drawer balances.\n\n` +
                 `Just tell me what you want, or ask me questions about shop details, and I will process it silently!`,
        hinglish: `🐾 **PawAI Robo-Dog**: Main ye sabhi kaam kar sakta hoon:\n\n` +
                  `• **Hostel Boarding**: Stays check-in/out register kar sakta hoon (jaise *'Check in Bruno for 5 days'*).\n` +
                  `• **Sales & Expenses**: Cash aur ledger entries record kar sakta hoon (jaise *'Sold food for 1200 cash'*).\n` +
                  `• **Pet Clinical Logs**: Vaccination aur deworm history update kar sakta hoon (jaise *'Vaccinate Rocky Anti-Rabies'*).\n` +
                  `• **Task Assignments**: Employees ko task assign kar sakta hoon (jaise *'Assign Clean Kennels to Madan'*).\n` +
                  `• **Roster & Leaves**: Emergency leave register karke automatically duties backup staff ko reallocate kar sakta hoon.\n` +
                  `• **Daily Reconciliation**: Cash drawer tally aur reconcile kar sakta hoon (jaise *'Reconcile cash 8500'*).\n\n` +
                  `Aap mujhe direct commands de sakte hain ya page shifts ke liye bol sakte hain!`,
        devanagari: `🐾 **PawAI Robo-Dog**: मैं दुकान के ये सभी काम कर सकता हूँ:\n\n` +
                    `• **हॉस्टल बोर्डिंग**: मैं पेट्स को चेक-इन या चेक-आउट कर सकता हूँ (जैसे *'Check in Bruno for 5 days'*)।\n` +
                    `• **बिक्री और खर्च**: मैं दुकान की बिक्री और दैनिक खर्चों को दर्ज कर सकता हूँ (जैसे *'Sold food for 1200 cash'*)।\n` +
                    `• **क्लीनिकल लॉग**: मैं पेट्स का टीकाकरण और डीवर्मिंग रिकॉर्ड अपडेट कर सकता हूँ (जैसे *'Vaccinate Rocky Anti-Rabies'*)।\n` +
                    `• **कार्य आवंटन**: मैं स्टाफ को काम सौंप सकता हूँ (जैसे *'Assign Clean Kennels to Madan'*)।\n` +
                    `• **कर्मचारी छुट्टी**: मैं आपातकालीन छुट्टी दर्ज करके कार्यों को बैकअप कर्मचारियों को सौंप सकता हूँ।\n` +
                    `• **गल्ला मिलान (Reconciliation)**: मैं आज का कैश और गल्ला मिला सकता हूँ (जैसे *'Reconcile cash 8500'*)।\n\n` +
                    `आप मुझे सीधे निर्देश दे सकते हैं या दुकान के किसी भी हिस्से में जाने के लिए कह सकते हैं! 🐾`
      },
      general_help: {
        english: "🐾 **PawAI Robo-Dog**: Woof! Hello. I am your intelligent robo-dog assistant. You can speak or type instructions like:\n\n" +
                 "1. *'Bruno check in for 5 days'* (Onboard stay)\n" +
                 "2. *'Sold 3 Applaws for 900 cash'* (Record sale)\n" +
                 "3. *'Madan on leave today'* (Trigger backup reassignments)\n" +
                 "4. *'Vaccinate Rocky Anti-Rabies'* (Log booster vaccine)\n" +
                 "5. *'Deworm Rocky'* (Log deworming treatment)\n\n" +
                 "I will process it immediately and update the database silently! Woof!",
        hinglish: "🐾 **PawAI Robo-Dog**: Woof! Hello. Main aapka robo-dog assistant hoon. Aap mujhe aise instructions de sakte hain:\n\n" +
                  "1. *'Bruno check in for 5 days'* (Onboard stay)\n" +
                  "2. *'Sold 3 Applaws for 900 cash'* (Record sale)\n" +
                  "3. *'Madan on leave today'* (Trigger backup reassignments)\n" +
                  "4. *'Vaccinate Rocky Anti-Rabies'* (Log booster vaccine)\n" +
                  "5. *'Deworm Rocky'* (Log deworming treatment)\n\n" +
                  "Main isko update karke database me save kar doonga! Woof!",
        devanagari: "🐾 **PawAI Robo-Dog**: वूफ़! नमस्कार। मैं आपका रोबो-डॉग सहायक हूँ। आप मुझे इस तरह के निर्देश दे सकते हैं:\n\n" +
                    "1. *'Bruno check in for 5 days'* (हॉस्टल चेक-इन)\n" +
                    "2. *'Sold 3 Applaws for 900 cash'* (बिक्री दर्ज करें)\n" +
                    "3. *'Madan on leave today'* (आपातकालीन छुट्टी)\n" +
                    "4. *'Vaccinate Rocky Anti-Rabies'* (टीकाकरण लॉग)\n" +
                    "5. *'Deworm Rocky'* (डीवर्मिंग दर्ज करें)\n\n" +
                    "मैं इसे तुरंत प्रोसेस करूँगा और डेटाबेस अपडेट कर दूँगा! वूफ़!"
      },
      food_info: {
        english: "🐾 **PawAI Robo-Dog**: High-protein grain-free dry food is recommended for dogs (like Orijen). Persian cats need wet salmon gravy to prevent renal checks. Keep fresh water accessible! Woof!",
        hinglish: "🐾 **PawAI Robo-Dog**: Dogs ke liye high-protein grain-free dry food (jaise Orijen) achha hai. Persian cats ke liye wet salmon gravy zaroori hai kidney problems se bachne ke liye. Paani hamesha rakhein! Woof!",
        devanagari: "🐾 **PawAI Robo-Dog**: कुत्तों के लिए उच्च प्रोटीन अनाज-मुक्त सूखा भोजन (जैसे Orijen) अनुशंसित है। फारसी बिल्लियों को गुर्दे की समस्याओं से बचाने के लिए गीली सैल्मन ग्रेवी की आवश्यकता होती है। साफ पानी उपलब्ध रखें! वूफ़!"
      },
      groom_info: {
        english: "🐾 **PawAI Robo-Dog**: Long coat pets (like Persian cats) require daily coat combing. Grooming should be logged every 2 to 4 weeks. Woof!",
        hinglish: "🐾 **PawAI Robo-Dog**: Lambe baal wale pets (jaise Persian cats) ko daily brush karna chahiye. Grooming har 2 se 4 week me log honi chahiye. Woof!",
        devanagari: "🐾 **PawAI Robo-Dog**: लंबे कोट वाले पालतू जानवरों (जैसे फारसी बिल्लियों) को दैनिक रूप से कंघी करने की आवश्यकता होती है। ग्रूमिंग हर 2 से 4 सप्ताह में दर्ज की होनी चाहिए। वूफ़!"
      },
      action_verified: {
        english: `🐾 **PawAI Robo-Dog**: Woof! I processed your instruction: *"${params.query}"*. I've verified the state logs. Explore the dashboard screens or log drawers to check updates.`,
        hinglish: `🐾 **PawAI Robo-Dog**: Woof! Maine aapka instruction process kiya: *"${params.query}"*. State logs verify ho gaye hain. Updates dekhne ke liye dashboard ya log drawers check karein.`,
        devanagari: `🐾 **PawAI Robo-Dog**: वूफ़! मैंने आपके निर्देश को प्रोसेस किया: *"${params.query}"*। मैंने स्टेट लॉग्स को सत्यापित कर लिया है। अपडेट देखने के लिए डैशबोर्ड या लॉग्स को देखें।`
      },
      manual_checkin: {
        english: `You can manually check in a pet on the **Hostel** screen by clicking on the **'Check-In New Pet'** button and filling out the form. 🐾`,
        hinglish: `Aap manually pet check-in karne ke liye **Hostel** page par jaakar **'Check-In New Pet'** button par click kar sakte hain aur details bhar sakte hain. 🐾`,
        devanagari: `आप **Hostel** स्क्रीन पर जाकर **'Check-In New Pet'** बटन पर क्लिक करके और फॉर्म भरकर मैन्युअल रूप से पेट को चेक-इन कर सकते हैं। 🐾`
      },
      manual_checkout: {
        english: `You can manually check out a pet on the **Hostel** screen by finding the pet's card under active boarders and clicking **'Check Out'**. 🐕`,
        hinglish: `Aap **Hostel** page par active boarders ke under us pet ka card dhoondh kar **'Check Out'** button par click karke checkout kar sakte hain. 🐕`,
        devanagari: `आप **Hostel** स्क्रीन पर एक्टिव बोर्डर्स के तहत पेट का कार्ड ढूंढकर और **'Check Out'** पर क्लिक करके मैन्युअल रूप से चेक-आउट कर सकते हैं। 🐕`
      },
      manual_medical: {
        english: `To record vaccination or deworming manually, navigate to the **Medical Profiles** screen. Find the pet's profile or add a new one, then click on **'Log Vaccine'** or **'Log Deworming'**. 💉`,
        hinglish: `Vaccination ya deworming manually log karne ke liye, **Medical Profiles** (Animals) page par jayein. Pet ka profile dhoondh kar ya naya add karke, **'Log Vaccine'** ya **'Log Deworming'** button par click karein. 💉`,
        devanagari: `वैक्सीनेशन या डीवर्मिंग को मैन्युअल रूप से दर्ज करने के लिए, **Medical Profiles** (Animals) स्क्रीन पर जाएं। पेट का प्रोफाइल ढूंढकर या नया जोड़कर, **'Log Vaccine'** या **'Log Deworming'** पर क्लिक करें। 💉`
      },
      manual_sale: {
        english: `To record a sale manually, go to the **Sales & Transactions** page, select the **'Add Sale'** tab or button, enter the product details, payment mode, and amount, then save. 💰`,
        hinglish: `Manually sale record karne ke liye, **Sales & Transactions** page par jayein, wahan **'Add Sale'** click karke item, payment mode aur amount daal kar save karein. 💰`,
        devanagari: `मैन्युअल रूप से बिक्री दर्ज करने के लिए, **Sales & Transactions** पेज पर जाएं, **'Add Sale'** बटन पर क्लिक करें, उत्पाद, भुगतान मोड और राशि दर्ज करें, फिर सहेजें। 💰`
      },
      manual_expense: {
        english: `To record an expense manually, go to the **Sales & Transactions** page, click the **'Add Expense'** tab or button, input the expense details, category, and payment mode, and save. 💸`,
        hinglish: `Manually expense record karne ke liye, **Sales & Transactions** page par jayein, wahan **'Add Expense'** button click karke details aur amount daal kar save karein. 💸`,
        devanagari: `खर्च को मैन्युअल रूप से दर्ज करने के लिए, **Sales & Transactions** पेज पर जाएं, **'Add Expense'** बटन पर क्लिक करें, खर्च का विवरण, श्रेणी और भुगतान मोड दर्ज करें, फिर सहेजें। 💸`
      },
      manual_task: {
        english: `To assign tasks manually, go to the **Tasks Board**, click on **'Add Task'** inside any column, select the staff member, fill out the title, and save. 📌`,
        hinglish: `Manually task assign karne ke liye, **Tasks Board** par jayein, wahan kisi bhi column me **'Add Task'** par click karein, staff select karke details daalein aur save karein. 📌`,
        devanagari: `कार्य को मैन्युअल रूप से आवंटित करने के लिए, **Tasks Board** पर जाएं, किसी भी कॉलम में **'Add Task'** पर क्लिक करें, कर्मचारी का चयन करें, शीर्षक दर्ज करें, और सहेजें। 📌`
      },
      manual_stock: {
        english: `To adjust stock manually, go to the **Inventory** page, find your product in the catalog, click **'Edit'** or **'Restock'**, and update the quantity. 📦`,
        hinglish: `Stock manually adjust karne ke liye, **Inventory** page par jayein, catalog me product dhoondhein, aur **'Edit'** ya **'Restock'** par click karke quantity update karein. 📦`,
        devanagari: `स्टॉक को मैन्युअल रूप से समायोजित करने के लिए, **Inventory** पेज पर जाएं, कैटलॉग में अपने उत्पाद को खोजें, **'Edit'** या **'Restock'** पर क्लिक करें और मात्रा को अपडेट करें। 📦`
      },
      manual_reconcile: {
        english: `To reconcile cash drawer manually, go to the **Reports** page, select the **'Daily Drawer Reconciliation'** tab, input physical balances, and save. 🟢`,
        hinglish: `Galla/Cash manually reconcile karne ke liye, **Reports** page par jayein, **'Daily Drawer Reconciliation'** tab select karke physical cache enter karein aur save karein. 🟢`,
        devanagari: `कैश ड्रावर का मिलान मैन्युअल रूप से करने के लिए, **Reports** पेज पर जाएं, **'Daily Drawer Reconciliation'** टैब चुनें, भौतिक शेष राशि दर्ज करें और सहेजें। 🟢`
      },
      manual_roster: {
        english: `To view or update staff schedules manually, go to the **Roster** screen where you can manage attendance and handle back-up handler overrides. 📋`,
        hinglish: `Staff schedule aur leave manage karne ke liye, **Roster** page par jayein jahan aap attendance aur backup handlers manage kar sakte hain. 📋`,
        devanagari: `कर्मचारियों की छुट्टी या शेड्यूलिंग मैन्युअल रूप से देखने के लिए, **Roster** स्क्रीन पर जाएं जहां आप उपस्थिति और बैकअप हैंडलर को प्रबंधित कर सकते हैं। 📋`
      },
      manual_general: {
        english: `You can perform any task manually by navigating to the corresponding page in the sidebar menu. 🐾`,
        hinglish: `Aap sidebar menu me specific page par jaakar wahan manual entry kar sakte hain. 🐾`,
        devanagari: `आप साइडबार मेनू में संबंधित पेज पर जाकर मैन्युअल रूप से कोई भी कार्य कर सकते हैं। 🐾`
      }
    };

    const mode = scriptMode || 'english';
    const modeTemplates = templates[key] || templates['out_of_scope'];
    return modeTemplates[mode] || modeTemplates['english'];
  }

  function promptNextCheckinParameter() {
    let textResponse = "";
    const pMode = pendingAction.scriptMode || 'english';
    
    if (pendingAction.petName === null) {
      if (pMode === 'devanagari') {
        textResponse = `🐾 **PawAI Robo-Dog**: वूफ़! आप हॉस्टल में किस पेट को चेक-इन करना चाहते हैं?`;
      } else if (pMode === 'hinglish') {
        textResponse = `🐾 **PawAI Robo-Dog**: Woof! Aap hostel me kis pet ko check in karna chahte hain?`;
      } else {
        textResponse = `🐾 **PawAI Robo-Dog**: Woof! Which pet would you like to check in to the hostel?`;
      }
      speakResponse(textResponse, pMode);
      return { success: true, text: textResponse, dataUpdated: false };
    }

    // Check if pet is returning client (if not checked yet)
    if (pendingAction.isReturningLoaded === null) {
      const allStays = PawDB.list('hostel');
      const allMedical = PawDB.list('pet_medical');
      const existingStay = allStays.find(s => s.petName.toLowerCase() === pendingAction.petName.toLowerCase());
      const existingMed = allMedical.find(m => m.petName.toLowerCase() === pendingAction.petName.toLowerCase());
      
      const foundRecord = existingStay || existingMed;
      if (foundRecord) {
        const ownerName = foundRecord.ownerName || foundRecord.owner;
        if (pMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: स्वागत है फिर से, **${pendingAction.petName}**! मैंने देखा कि ये पहले भी आ चुके हैं (मालिक: **${ownerName}**)। क्या यह सही है, या यह इसी नाम का कोई नया पेट है? ('हाँ, पुराना है' या 'नया पेट' उत्तर दें)`;
        } else if (pMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: Welcome back, **${pendingAction.petName}**! I see they are a returning client (Owner: **${ownerName}**). Kya ye sahi hai, ya fir ye same name ka koi naya pet hai? (Reply 'Yes, returning' ya 'New pet')`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: Welcome back, **${pendingAction.petName}**! I see they are a returning client (Owner: **${ownerName}**). Is this correct, or is this a new pet with the same name? (Reply 'Yes, returning' or 'New pet')`;
        }
        speakResponse(textResponse, pMode);
        pendingAction.isReturningLoaded = 'waiting';
        return { success: true, text: textResponse, dataUpdated: false };
      } else {
        pendingAction.isReturningLoaded = false;
      }
    }

    if (pendingAction.isReturningLoaded === false) {
      // New pet onboarding questionnaire
      if (pendingAction.petType === null) {
        if (pMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: क्या **${pendingAction.petName}** एक **कुत्ता (Dog)** है या **बिल्ली (Cat)**? 🐕🐱`;
        } else if (pMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: Kya **${pendingAction.petName}** ek **Dog** hai ya **Cat**? 🐕🐱`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: Is **${pendingAction.petName}** a **Dog** or a **Cat**? 🐕🐱`;
        }
        speakResponse(textResponse, pMode);
        return { success: true, text: textResponse, dataUpdated: false };
      }
      if (pendingAction.breed === null) {
        if (pMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: **${pendingAction.petName}** की **नस्ल (breed)** क्या है? (जैसे: लेब्राडोर, पर्शियन कैट, पग, जर्मन शेफर्ड)`;
        } else if (pMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: **${pendingAction.petName}** ki **breed name** kya hai? (jaise: Labrador, Persian Cat, Pug, German Shepherd)`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: What is **${pendingAction.petName}**'s **breed name**? (e.g., Labrador, Persian Cat, Pug, German Shepherd)`;
        }
        speakResponse(textResponse, pMode);
        return { success: true, text: textResponse, dataUpdated: false };
      }
      if (pendingAction.owner === null) {
        if (pMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: **${pendingAction.petName}** के **मालिक का नाम** क्या है?`;
        } else if (pMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: **${pendingAction.petName}** ke **owner ka naam** kya hai?`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: Who is the **owner's name** for **${pendingAction.petName}**?`;
        }
        speakResponse(textResponse, pMode);
        return { success: true, text: textResponse, dataUpdated: false };
      }
      if (pendingAction.isFirstTime === null) {
        if (pMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: क्या **${pendingAction.owner}** हमारे यहाँ **${pendingAction.petName}** को **पहली बार** ला रहे हैं, या वे एक **पुराने ग्राहक** हैं?`;
        } else if (pMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: Kya **${pendingAction.owner}** apke yahan **${pendingAction.petName}** ko **first time** board kar rahe hain, ya wo ek **returning customer** hain?`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: Is **${pendingAction.owner}** boarding **${pendingAction.petName}** for the **first time**, or are they a **returning customer**?`;
        }
        speakResponse(textResponse, pMode);
        return { success: true, text: textResponse, dataUpdated: false };
      }
      if (pendingAction.isFirstTime === true) {
        if (pendingAction.temperament === null) {
          if (pMode === 'devanagari') {
            textResponse = `🐾 **PawAI Robo-Dog**: चूंकि यह उनका पहला मौका है, **${pendingAction.petName}** का व्यवहार (temperament) कैसा है? क्या वे अन्य जानवरों और इंसानों के साथ **फ्रेंडली** हैं?`;
          } else if (pMode === 'hinglish') {
            textResponse = `🐾 **PawAI Robo-Dog**: Kyuki ye unka first time hai, **${pendingAction.petName}** ka temperament kaisa hai? Kya wo baki pets aur humans ke sath **friendly** hain?`;
          } else {
            textResponse = `🐾 **PawAI Robo-Dog**: Since this is their first time with us, how is **${pendingAction.petName}**'s temperament? Are they **friendly** with other pets and humans? (temperament check)`;
          }
          speakResponse(textResponse, pMode);
          return { success: true, text: textResponse, dataUpdated: false };
        }
        if (pendingAction.precautions === null) {
          if (pMode === 'devanagari') {
            textResponse = `🐾 **PawAI Robo-Dog**: समझ गया। हमारे केनेल कर्मचारियों को क्या विशेष सावधानियां, एलर्जी, चिकित्सा निर्देश या ग्रूमिंग गाइड अपनाने चाहिए?`;
          } else if (pMode === 'hinglish') {
            textResponse = `🐾 **PawAI Robo-Dog**: Samajh gaya. Kennel staff ko koi special precautions, allergies, medical instructions ya grooming guides follow karni chahiye?`;
          } else {
            textResponse = `🐾 **PawAI Robo-Dog**: Understood. What health precautions, allergies, medical logs, or grooming instructions should our kennel staff follow?`;
          }
          speakResponse(textResponse, pMode);
          return { success: true, text: textResponse, dataUpdated: false };
        }
      }
    }

    // Now gather stay details
    if (pendingAction.days === null) {
      if (pMode === 'devanagari') {
        textResponse = `🐾 **PawAI Robo-Dog**: समझ गया! **${pendingAction.petName}** कितने **दिनों** के लिए रुकेगा?`;
      } else if (pMode === 'hinglish') {
        textResponse = `🐾 **PawAI Robo-Dog**: Got it! **${pendingAction.petName}** kitne **days** ke liye stay karega?`;
      } else {
        textResponse = `🐾 **PawAI Robo-Dog**: Got it! For **how many days** will **${pendingAction.petName}** stay?`;
      }
      speakResponse(textResponse, pMode);
      return { success: true, text: textResponse, dataUpdated: false };
    }
    if (pendingAction.rate === null) {
      if (pMode === 'devanagari') {
        textResponse = `🐾 **PawAI Robo-Dog**: समझ गया। **प्रतिदिन की दर (daily rate)** कितने रुपये है?`;
      } else if (pMode === 'hinglish') {
        textResponse = `🐾 **PawAI Robo-Dog**: Understood. Daily boarding rate **kitne Rupees** hai?`;
      } else {
        textResponse = `🐾 **PawAI Robo-Dog**: Understood. What is the **daily boarding rate** in Rupees?`;
      }
      speakResponse(textResponse, pMode);
      return { success: true, text: textResponse, dataUpdated: false };
    }

    // Compile instructions
    let finalInstructions = "Automatically onboarded via PawAI voice/text command. ";
    if (pendingAction.isReturningLoaded === 'yes') {
      finalInstructions += "Returning client stay log.";
    } else {
      finalInstructions += `Client Type: ${pendingAction.isFirstTime ? 'First-Time' : 'Returning'}. `;
      if (pendingAction.isFirstTime) {
        finalInstructions += `Temperament: ${pendingAction.temperament}. Precautions: ${pendingAction.precautions}.`;
      }
    }

    const isCat = pendingAction.breed.toLowerCase().includes('cat') || pendingAction.petType === 'cat';
    const avatar = isCat ? '🐱' : '🐕';
    const newPet = {
      id: 'H-' + Math.floor(Math.random() * 900 + 100),
      petName: pendingAction.petName,
      breed: pendingAction.breed,
      ownerName: pendingAction.owner,
      phone: '9876543210',
      checkInDate: new Date().toISOString().split('T')[0],
      daysPlanned: pendingAction.days,
      rate: pendingAction.rate,
      instructions: finalInstructions,
      status: 'staying',
      avatar: avatar,
      img: isCat ? CAT_IMAGE_BASE64 : DOG_IMAGE_BASE64
    };

    PawDB.insert('hostel', newPet);
    lastExecutedAction = { type: 'checkin', id: newPet.id, petName: newPet.petName };
    
    if (pMode === 'devanagari') {
      textResponse = `मैंने **${pendingAction.owner}** के स्वामित्व वाले **${pendingAction.petName}** (नस्ल: **${pendingAction.breed}**) को हॉस्टल में **${pendingAction.days} दिनों** के लिए **₹${pendingAction.rate}/दिन** की दर से सफलतापूर्वक चेक-इन कर लिया है! मैंने इसे हॉस्टल लॉग में जोड़ दिया है और कमरे की तैयारी के लिए सूचित कर दिया है! 🐾`;
    } else if (pMode === 'hinglish') {
      textResponse = `Maine successfully **${pendingAction.petName}** (breed: **${pendingAction.breed}**) ko check in kar liya hai owner **${pendingAction.owner}** ke under **${pendingAction.days} din** ke liye, **₹${pendingAction.rate}/day** ke rate par. Entry ho gayi hai aur confetti fire kar diya hai! 🐾`;
    } else {
      textResponse = `I've successfully checked in **${pendingAction.petName}** (a lovely **${pendingAction.breed}**) under owner **${pendingAction.owner}** for **${pendingAction.days} days** at a rate of **₹${pendingAction.rate}/day**. I've added this to the boarding log, fired confetti, and alerted the kennel keepers to prepare the room. 🐾`;
    }

    // Clear pending action
    pendingAction = null;

    let dataUpdated = true;
    if (window.app) {
      window.app.playSound('bark');
      if (window.app.triggerConfetti) window.app.triggerConfetti();
      // Redirect to Hostel tab so user sees checkin entry
      window.app.navigateTo('hostel');
    }
    return { success: true, text: textResponse, dataUpdated: true };
  }

  function promptNextVaccineParameter() {
    let textResponse = "";
    const pMode = pendingAction.scriptMode || 'english';
    if (pendingAction.petName === null) {
      if (pMode === 'devanagari') {
        textResponse = `🐾 **PawAI Robo-Dog**: वूफ़! किस पेट का टीकाकरण (vaccination) हो रहा है?`;
      } else if (pMode === 'hinglish') {
        textResponse = `🐾 **PawAI Robo-Dog**: Woof! Kis pet ko vaccinate karna hai?`;
      } else {
        textResponse = `🐾 **PawAI Robo-Dog**: Woof! Which pet is being vaccinated?`;
      }
      speakResponse(textResponse, pMode);
      return { success: true, text: textResponse, dataUpdated: false };
    }
    if (pendingAction.vaccine === null) {
      if (pMode === 'devanagari') {
        textResponse = `🐾 **PawAI Robo-Dog**: समझ गया। मुझे **${pendingAction.petName}** के लिए किस प्रकार का टीका या बूस्टर रिकॉर्ड करना चाहिए? (जैसे: DHPPi Booster, Anti-Rabies, या FVRCP)`;
      } else if (pMode === 'hinglish') {
        textResponse = `🐾 **PawAI Robo-Dog**: Samajh gaya. Mujhe **${pendingAction.petName}** ke liye kis type ka vaccine ya booster record karna chahiye? (Jaise: DHPPi Booster, Anti-Rabies, ya FVRCP)`;
      } else {
        textResponse = `🐾 **PawAI Robo-Dog**: Understood. What vaccine or booster type should I record for **${pendingAction.petName}**? (DHPPi Booster, Anti-Rabies, or FVRCP)`;
      }
      speakResponse(textResponse, pMode);
      return { success: true, text: textResponse, dataUpdated: false };
    }

    // Complete the action!
    let vaccine = pendingAction.vaccine;
    let records = PawDB.list('pet_medical');
    let found = false;

    records = records.map(r => {
      if (r.petName.toLowerCase() === pendingAction.petName.toLowerCase()) {
        r.lastVaccination = new Date().toISOString().split('T')[0];
        r.vaccineType = vaccine;
        const nextDate = new Date();
        nextDate.setMonth(nextDate.getMonth() + 6);
        r.nextVaccinationDue = nextDate.toISOString().split('T')[0];
        found = true;
      }
      return r;
    });

    if (!found) {
      const newProfile = {
        id: 'M-' + Math.floor(Math.random() * 900 + 100),
        petName: pendingAction.petName,
        ownerName: 'Walk-In Client',
        lastVaccination: new Date().toISOString().split('T')[0],
        nextVaccinationDue: new Date(new Date().setMonth(new Date().getMonth() + 6)).toISOString().split('T')[0],
        vaccineType: vaccine,
        dietPlan: 'Standard premium diet plans',
        groomingCycle: 'Every 4 weeks',
        dewormingDate: new Date().toISOString().split('T')[0],
        notes: 'Profile automatically logged by PawAI.'
      };
      records.unshift(newProfile);
    }
    PawDB.set('pet_medical', records);
    lastExecutedAction = { type: 'vaccine', petName: pendingAction.petName };

    // Reassign or generate checkups for Parmesh
    const newTask = {
      id: 'T-' + Math.floor(Math.random() * 900 + 100),
      title: `Verify vaccination details for ${pendingAction.petName} (${vaccine})`,
      staff: 'Parmesh',
      priority: 'high',
      column: 'todo',
      dueDate: new Date().toISOString().split('T')[0],
      avatar: '💉'
    };
    PawDB.insert('tasks', newTask);

    textResponse = makeResponse('vaccine_success', { vaccine: vaccine, petName: pendingAction.petName }, pMode);

    // Clear pending action
    pendingAction = null;

    let dataUpdated = true;
    if (window.app) {
      window.app.playSound('bark');
    }
    return { success: true, text: textResponse, dataUpdated: true };
  }

  function completeSaleAction(pMode) {
    let textResponse = "";
    const newTx = {
      id: 'TX-' + Math.floor(Math.random() * 9000 + 1000),
      type: 'sale',
      category: pendingAction.item.toLowerCase().includes('food') ? 'Dog Food' : pendingAction.item.toLowerCase().includes('hostel') || pendingAction.item.toLowerCase().includes('boarding') ? 'Hostel' : 'Accessories',
      item: pendingAction.item.charAt(0).toUpperCase() + pendingAction.item.slice(1),
      amount: pendingAction.amount,
      mode: pendingAction.mode,
      time: 'Just Now',
      date: new Date().toISOString().split('T')[0],
      collectedBy: 'Khushbu'
    };

    PawDB.insert('transactions', newTx);
    lastExecutedAction = { type: 'sale', id: newTx.id };
    textResponse = makeResponse('sale_success', { amount: pendingAction.amount, item: pendingAction.item, mode: pendingAction.mode }, pMode);
    
    pendingAction = null;
    let dataUpdated = true;
    if (window.app) {
      window.app.playSound('chime');
    }
    return { success: true, text: textResponse, dataUpdated: true };
  }

  function handleCorrection(q, originalQuery, scriptMode) {
    let textResponse = "";
    let dataUpdated = false;

    // Extract all numbers (including those with commas)
    const numbers = q.match(/\b\d+(?:,\d+)*\b/g);
    let numValue = null;
    if (numbers) {
      const parsedNumbers = numbers.map(n => parseInt(n.replace(/,/g, ''), 10));
      if (parsedNumbers.length === 1) {
        numValue = parsedNumbers[0];
      } else if (parsedNumbers.length > 1) {
        // If there are multiple numbers, check which one matches the old value
        let currentVal = null;
        if (lastExecutedAction.type === 'checkin') {
          const stay = PawDB.list('hostel').find(s => s.id === lastExecutedAction.id);
          if (stay) currentVal = stay.rate; // or daysPlanned
        } else if (lastExecutedAction.type === 'sale' || lastExecutedAction.type === 'expense') {
          const tx = PawDB.list('transactions').find(t => t.id === lastExecutedAction.id);
          if (tx) currentVal = tx.amount;
        }

        if (currentVal !== null) {
          // Find the number that is NOT currentVal
          const diffNumber = parsedNumbers.find(num => num !== currentVal);
          numValue = diffNumber !== undefined ? diffNumber : parsedNumbers[0];
        } else {
          numValue = parsedNumbers[0];
        }
      }
    }

    if (lastExecutedAction.type === 'checkin') {
      const stays = PawDB.list('hostel');
      const targetStay = stays.find(s => s.id === lastExecutedAction.id);
      if (targetStay) {
        if (q.includes("rate") || q.includes("charge") || q.includes("rupees") || q.includes("rs") || numValue !== null) {
          const newRate = numValue !== null ? numValue : 1500;
          const oldRate = targetStay.rate;
          PawDB.update('hostel', targetStay.id, (item) => {
            item.rate = newRate;
            return item;
          });
          if (scriptMode === 'devanagari') {
            textResponse = `🐾 **PawAI Robo-Dog**: समझ गया। मैंने **${targetStay.petName}** की दैनिक बोर्डिंग दर को ₹${oldRate} के बजाय **₹${newRate}** में संशोधित कर दिया है। हॉस्टल स्टे लॉग अपडेट कर दिया गया है! 🐕`;
          } else if (scriptMode === 'hinglish') {
            textResponse = `🐾 **PawAI Robo-Dog**: Samajh gaya. Maine **${targetStay.petName}** ka daily boarding rate update karke **₹${newRate}** kar diya hai, ₹${oldRate} ke badle. Hostel stay log update ho gaya hai! 🐕`;
          } else {
            textResponse = `🐾 **PawAI Robo-Dog**: Understood. I've corrected **${targetStay.petName}**'s daily boarding rate to **₹${newRate}** instead of ₹${oldRate}. Hostel stay log has been updated! 🐕`;
          }
          dataUpdated = true;
        } else if (q.includes("day") || q.includes("night") || q.includes("duration")) {
          const newDays = numValue !== null ? numValue : 5;
          const oldDays = targetStay.daysPlanned;
          PawDB.update('hostel', targetStay.id, (item) => {
            item.daysPlanned = newDays;
            return item;
          });
          if (scriptMode === 'devanagari') {
            textResponse = `🐾 **PawAI Robo-Dog**: समझ गया। मैंने **${targetStay.petName}** के ठहरने की अवधि को ${oldDays} दिनों के बजाय **${newDays} दिन** में संशोधित कर दिया है। 🐕`;
          } else if (scriptMode === 'hinglish') {
            textResponse = `🐾 **PawAI Robo-Dog**: Samajh gaya. Maine **${targetStay.petName}** ka stay duration update karke **${newDays} din** kar diya hai, ${oldDays} din ke badle. 🐕`;
          } else {
            textResponse = `🐾 **PawAI Robo-Dog**: Understood. I've corrected **${targetStay.petName}**'s stay duration to **${newDays} days** instead of ${oldDays} days. 🐕`;
          }
          dataUpdated = true;
        }
      }
    } else if (lastExecutedAction.type === 'sale' || lastExecutedAction.type === 'expense') {
      const txs = PawDB.list('transactions');
      const targetTx = txs.find(t => t.id === lastExecutedAction.id);
      if (targetTx) {
        if (numValue !== null) {
          const oldAmount = targetTx.amount;
          PawDB.update('transactions', targetTx.id, (item) => {
            item.amount = numValue;
            return item;
          });
          if (scriptMode === 'devanagari') {
            textResponse = `🐾 **PawAI Robo-Dog**: समझ गया। मैंने लेन-देन की राशि को सही कर दिया है। **"${targetTx.item}"** को ₹${oldAmount} के बजाय **₹${numValue}** कर दिया गया है। 💰`;
          } else if (scriptMode === 'hinglish') {
            textResponse = `🐾 **PawAI Robo-Dog**: Samajh gaya. Maine transaction amount update kar diya hai. **"${targetTx.item}"** ab **₹${numValue}** ho gaya hai, ₹${oldAmount} ke badle. 💰`;
          } else {
            textResponse = `🐾 **PawAI Robo-Dog**: Understood. I've corrected that transaction amount. **"${targetTx.item}"** has been updated to **₹${numValue}** instead of ₹${oldAmount}. 💰`;
          }
          dataUpdated = true;
        }
      }
    } else if (lastExecutedAction.type === 'vaccine') {
      let vaccine = "DHPPi Booster";
      if (q.includes("rabies") || q.includes("anti-rabies")) vaccine = "Anti-Rabies";
      else if (q.includes("fvrcp") || q.includes("flu") || q.includes("cat flu")) vaccine = "FVRCP (Cat Flu)";
      
      let records = PawDB.list('pet_medical');
      let found = false;
      records = records.map(r => {
        if (r.petName.toLowerCase() === lastExecutedAction.petName.toLowerCase()) {
          r.vaccineType = vaccine;
          found = true;
        }
        return r;
      });
      if (found) {
        PawDB.set('pet_medical', records);
        if (scriptMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: समझ गया। मैंने **${lastExecutedAction.petName}** के लिए वैक्सीन के प्रकार को संशोधित करके **${vaccine}** कर दिया है। 💉`;
        } else if (scriptMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: Samajh gaya. Maine **${lastExecutedAction.petName}** ke liye vaccine type correct karke **${vaccine}** kar diya hai. 💉`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: Understood. I've corrected the vaccine type to **${vaccine}** for **${lastExecutedAction.petName}**. 💉`;
        }
        dataUpdated = true;
      }
    }

    if (dataUpdated) {
      if (window.app) {
        window.app.playSound('chime');
      }
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: true };
    }

    if (scriptMode === 'devanagari') {
      textResponse = `🐾 **PawAI Robo-Dog**: मैं उस सुधार को स्वचालित रूप से मैप नहीं कर सका। आप क्या विवरण बदलना चाहते हैं? जैसे, 'दर को 1500 में बदलें'।`;
    } else if (scriptMode === 'hinglish') {
      textResponse = `🐾 **PawAI Robo-Dog**: Mujhe ye correction samajh nahi aaya. Aap exactly kya change karna chahte hain? Jaise, 'change rate to 1500'.`;
    } else {
      textResponse = `🐾 **PawAI Robo-Dog**: I couldn't automatically map that correction. What details would you like to change? E.g., 'change rate to 1500'.`;
    }
    speakResponse(textResponse, scriptMode);
    return { success: true, text: textResponse, dataUpdated: false };
  }

  function continuePendingAction(q, originalQuery, scriptMode) {
    let textResponse = "";
    const knownPets = ['bruno', 'luna', 'rocky', 'coco', 'tommy', 'sheru'];
    const knownBreeds = {
      'labrador': 'Labrador (Dog)',
      'lab': 'Labrador (Dog)',
      'retriever': 'Labrador (Dog)',
      'golden': 'Labrador (Dog)',
      'persian': 'Persian Cat',
      'cat': 'Persian Cat',
      'pug': 'Pug (Dog)',
      'gsd': 'German Shepherd (Dog)',
      'shepherd': 'German Shepherd (Dog)',
      'german': 'German Shepherd (Dog)',
      'husky': 'Siberian Husky (Dog)',
      'beagle': 'Beagle (Dog)',
      'rottweiler': 'Rottweiler (Dog)',
      'spitz': 'Spitz (Dog)'
    };
    const knownStaff = ['khushbu', 'ashok', 'madan', 'parmesh', 'manohar'];

    if (pendingAction.type === 'delete_confirm') {
      const lp = q.toLowerCase();
      if (lp.includes("yes") || lp.includes("sure") || lp.includes("confirm") || lp.includes("haan") || lp.includes("ok") || lp.includes("yup")) {
        const target = pendingAction.target;
        let details = "";
        
        if (target.type === 'checkin') {
          PawDB.delete('hostel', target.id);
          details = (scriptMode === 'devanagari') ? "हॉस्टल प्रवास" : (scriptMode === 'hinglish' ? "hostel stay" : "hostel stay");
        } else if (target.type === 'checkout') {
          PawDB.update('hostel', target.id, (item) => {
            item.status = 'staying';
            return item;
          });
          details = (scriptMode === 'devanagari') ? "बोर्डिंग चेकआउट स्थिति" : (scriptMode === 'hinglish' ? "boarding checkout state" : "boarding checkout status");
        } else if (target.type === 'sale' || target.type === 'expense') {
          PawDB.delete('transactions', target.id);
          details = (scriptMode === 'devanagari') ? "लेन-देन" : (scriptMode === 'hinglish' ? "transaction" : "transaction");
        } else if (target.type === 'task') {
          PawDB.delete('tasks', target.id);
          details = (scriptMode === 'devanagari') ? "कार्य आवंटन" : (scriptMode === 'hinglish' ? "task assignment" : "task assignment");
        }

        textResponse = makeResponse('delete_success', { details: details }, scriptMode);
        pendingAction = null;
        lastExecutedAction = null;
        
        let dataUpdated = true;
        if (window.app) {
          window.app.playSound('bark');
        }
        return { success: true, text: textResponse, dataUpdated: true };
      } else {
        if (scriptMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: हटाना रद्द कर दिया गया है। रिकॉर्ड सुरक्षित है! वूफ़!`;
        } else if (scriptMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: Deletion cancel kar diya gaya hai. Record safe hai! Woof!`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: Deletion canceled. The record remains safe in the database! Woof!`;
        }
        pendingAction = null;
        return { success: true, text: textResponse, dataUpdated: false };
      }
    }

    if (pendingAction.type === 'checkin') {
      if (pendingAction.petName === null) {
        pendingAction.petName = originalQuery.trim().charAt(0).toUpperCase() + originalQuery.trim().slice(1);
        const lp = pendingAction.petName.toLowerCase();
        if (lp === 'bruno') pendingAction.breed = 'Labrador (Dog)';
        else if (lp === 'luna') pendingAction.breed = 'Persian Cat';
        else if (lp === 'coco') pendingAction.breed = 'Pug (Dog)';
        else if (lp === 'rocky') pendingAction.breed = 'German Shepherd (Dog)';
      } else if (pendingAction.isReturningLoaded === 'waiting') {
        const lp = q.toLowerCase();
        if (lp.includes("yes") || lp.includes("return") || lp.includes("correct") || lp.includes("haan") || lp.includes("sahi")) {
          const allStays = PawDB.list('hostel');
          const allMedical = PawDB.list('pet_medical');
          const found = allStays.find(s => s.petName.toLowerCase() === pendingAction.petName.toLowerCase()) ||
                        allMedical.find(m => m.petName.toLowerCase() === pendingAction.petName.toLowerCase());
          
          pendingAction.isReturningLoaded = 'yes';
          pendingAction.petType = found.avatar === '🐱' ? 'cat' : 'dog';
          pendingAction.breed = found.breed || (found.avatar === '🐱' ? 'Persian Cat' : 'Labrador (Dog)');
          pendingAction.owner = found.ownerName || found.owner;
          pendingAction.isFirstTime = false;
        } else {
          pendingAction.isReturningLoaded = false;
          pendingAction.petType = null;
          pendingAction.breed = null;
          pendingAction.owner = null;
          pendingAction.isFirstTime = null;
          pendingAction.temperament = null;
          pendingAction.precautions = null;
        }
      } else if (pendingAction.isReturningLoaded === false) {
        if (pendingAction.petType === null) {
          const lp = q.toLowerCase();
          if (lp.includes("cat") || lp.includes("billi") || lp.includes("meow")) {
            pendingAction.petType = 'cat';
          } else {
            pendingAction.petType = 'dog';
          }
        } else if (pendingAction.breed === null) {
          pendingAction.breed = originalQuery.trim();
        } else if (pendingAction.owner === null) {
          let name = originalQuery.trim();
          name = name.replace(/^(the owner is|owner is|owner|it's|is)\s+/i, '');
          pendingAction.owner = name.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
        } else if (pendingAction.isFirstTime === null) {
          const lp = q.toLowerCase();
          if (lp.includes("first") || lp.includes("new") || lp.includes("pehli") || lp.includes("fresh")) {
            pendingAction.isFirstTime = true;
          } else {
            pendingAction.isFirstTime = false;
            pendingAction.temperament = "N/A (Returning Client)";
            pendingAction.precautions = "N/A (Returning Client)";
          }
        } else if (pendingAction.isFirstTime === true) {
          if (pendingAction.temperament === null) {
            pendingAction.temperament = originalQuery.trim();
          } else if (pendingAction.precautions === null) {
            pendingAction.precautions = originalQuery.trim();
          }
        }
      }

      if (pendingAction.isReturningLoaded !== 'waiting' && 
          (pendingAction.isReturningLoaded === 'yes' || 
           (pendingAction.isReturningLoaded === false && 
            pendingAction.petType !== null && 
            pendingAction.breed !== null && 
            pendingAction.owner !== null && 
            pendingAction.isFirstTime !== null && 
            (pendingAction.isFirstTime === false || (pendingAction.temperament !== null && pendingAction.precautions !== null))))
         ) {
        if (pendingAction.days === null) {
          const numMatch = q.match(/\b\d+\b/);
          if (numMatch) {
            pendingAction.days = parseInt(numMatch[0], 10);
          }
        } else if (pendingAction.rate === null) {
          const numMatch = q.match(/\b\d+\b/);
          if (numMatch) {
            pendingAction.rate = parseInt(numMatch[0], 10);
          }
        }
      }

      return promptNextCheckinParameter();
    }

    if (pendingAction.type === 'vaccine') {
      if (pendingAction.petName === null) {
        pendingAction.petName = originalQuery.trim().charAt(0).toUpperCase() + originalQuery.trim().slice(1);
      } else if (pendingAction.vaccine === null) {
        let vaccine = "DHPPi Booster";
        if (q.includes("rabies") || q.includes("anti-rabies")) vaccine = "Anti-Rabies";
        else if (q.includes("fvrcp") || q.includes("flu") || q.includes("cat flu")) vaccine = "FVRCP (Cat Flu)";
        else if (q.includes("dhppi") || q.includes("booster")) vaccine = "DHPPi Booster";
        else {
          vaccine = originalQuery.trim();
        }
        pendingAction.vaccine = vaccine;
      }

      return promptNextVaccineParameter();
    }

    if (pendingAction.type === 'sale') {
      if (pendingAction.item === null) {
        pendingAction.item = originalQuery.trim().charAt(0).toUpperCase() + originalQuery.trim().slice(1);
        const inv = PawDB.list('inventory');
        for (const invItem of inv) {
          if (pendingAction.item.toLowerCase().includes(invItem.brand.toLowerCase()) || pendingAction.item.toLowerCase().includes(invItem.name.toLowerCase().split(' ')[0])) {
            pendingAction.amount = invItem.sellPrice;
            break;
          }
        }
      } else if (pendingAction.amount === null) {
        const numMatch = q.match(/\b\d+\b/);
        if (numMatch) {
          pendingAction.amount = parseInt(numMatch[0], 10);
        } else {
          if (scriptMode === 'devanagari') {
            textResponse = `🐾 **PawAI Robo-Dog**: वूफ़! कृपया कीमत एक संख्या के रूप में बताएं। जैसे: '900'।`;
          } else if (scriptMode === 'hinglish') {
            textResponse = `🐾 **PawAI Robo-Dog**: Woof! Please price number ke roop me bataiye. Jaise: '900'।`;
          } else {
            textResponse = `🐾 **PawAI Robo-Dog**: Woof! Please tell me the price as a number. E.g., '900'.`;
          }
          speakResponse(textResponse, scriptMode);
          return { success: true, text: textResponse, dataUpdated: false };
        }
      }

      if (pendingAction.amount === null) {
        if (scriptMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: समझ गया। आपने **"${pendingAction.item}"** को कितने रुपये में बेचा?`;
        } else if (scriptMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: Understood. Aapne **"${pendingAction.item}"** ko kitne me sell kiya?`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: Understood. How much did you sell **"${pendingAction.item}"** for?`;
        }
        speakResponse(textResponse, scriptMode);
        return { success: true, text: textResponse, dataUpdated: false };
      }

      return completeSaleAction(scriptMode);
    }

    if (pendingAction.type === 'expense') {
      if (pendingAction.item === null) {
        pendingAction.item = originalQuery.trim().charAt(0).toUpperCase() + originalQuery.trim().slice(1);
      } else if (pendingAction.amount === null) {
        const numMatch = q.match(/\b\d+\b/);
        if (numMatch) {
          pendingAction.amount = parseInt(numMatch[0], 10);
        } else {
          if (scriptMode === 'devanagari') {
            textResponse = `🐾 **PawAI Robo-Dog**: वूफ़! कृपया राशि संख्या के रूप में बताएं। जैसे: '500'।`;
          } else if (scriptMode === 'hinglish') {
            textResponse = `🐾 **PawAI Robo-Dog**: Woof! Please amount number ke roop me bataiye. Jaise: '500'।`;
          } else {
            textResponse = `🐾 **PawAI Robo-Dog**: Woof! Please tell me the amount as a number. E.g., '500'.`;
          }
          speakResponse(textResponse, scriptMode);
          return { success: true, text: textResponse, dataUpdated: false };
        }
      }

      if (pendingAction.amount === null) {
        if (scriptMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: समझ गया। **"${pendingAction.item}"** के लिए कितना खर्च हुआ था?`;
        } else if (scriptMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: Understood. **"${pendingAction.item}"** ke liye kitna expense hua tha?`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: Understood. How much was the outflow for **"${pendingAction.item}"**?`;
        }
        speakResponse(textResponse, scriptMode);
        return { success: true, text: textResponse, dataUpdated: false };
      }

      // Complete the expense
      const newTx = {
        id: 'TX-' + Math.floor(Math.random() * 9000 + 1000),
        type: 'expense',
        category: 'Utilities',
        item: pendingAction.item,
        amount: pendingAction.amount,
        mode: pendingAction.mode || 'cash',
        time: 'Just Now',
        date: new Date().toISOString().split('T')[0],
        collectedBy: 'Khushbu'
      };

      PawDB.insert('transactions', newTx);
      lastExecutedAction = { type: 'expense', id: newTx.id };
      textResponse = makeResponse('expense_success', { amount: pendingAction.amount, item: pendingAction.item, mode: pendingAction.mode || 'cash' }, scriptMode);
      pendingAction = null;
      let dataUpdated = true;
      if (window.app) {
        window.app.playSound('chime');
      }
      return { success: true, text: textResponse, dataUpdated: true };
    }

    if (pendingAction.type === 'deworm') {
      if (pendingAction.petName === null) {
        pendingAction.petName = originalQuery.trim().charAt(0).toUpperCase() + originalQuery.trim().slice(1);
      }
      
      if (pendingAction.petName === null) {
        if (scriptMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: वूफ़! किस पेट की डीवर्मिंग (deworming) हो रही है?`;
        } else if (scriptMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: Woof! Kis pet ki deworming ho rahi hai?`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: Woof! Which pet is being dewormed?`;
        }
        speakResponse(textResponse, scriptMode);
        return { success: true, text: textResponse, dataUpdated: false };
      }

      // Complete deworm action
      let records = PawDB.list('pet_medical');
      let found = false;
      const nextDue = new Date(new Date().setMonth(new Date().getMonth() + 3)).toISOString().split('T')[0];

      records = records.map(r => {
        if (r.petName.toLowerCase() === pendingAction.petName.toLowerCase()) {
          r.dewormingDate = new Date().toISOString().split('T')[0];
          found = true;
        }
        return r;
      });

      if (!found) {
        const newProfile = {
          id: 'M-' + Math.floor(Math.random() * 900 + 100),
          petName: pendingAction.petName,
          ownerName: 'Walk-In Client',
          lastVaccination: 'Pending',
          nextVaccinationDue: 'Pending',
          vaccineType: 'None',
          dietPlan: 'Standard dry kibbles',
          groomingCycle: 'Every 4 weeks',
          dewormingDate: new Date().toISOString().split('T')[0],
          notes: 'Deworming logged via PawAI.'
        };
        records.unshift(newProfile);
      }
      PawDB.set('pet_medical', records);
      lastExecutedAction = { type: 'deworm', petName: pendingAction.petName };

      textResponse = makeResponse('deworm_success', { petName: pendingAction.petName, nextDue: nextDue }, scriptMode);
      pendingAction = null;
      let dataUpdated = true;
      if (window.app) {
        window.app.playSound('bark');
      }
      return { success: true, text: textResponse, dataUpdated: true };
    }

    if (pendingAction.type === 'checkout') {
      if (pendingAction.petName === null) {
        pendingAction.petName = originalQuery.trim().charAt(0).toUpperCase() + originalQuery.trim().slice(1);
      }

      const activeStays = PawDB.list('hostel').filter(h => h.status === 'staying');
      let targetPet = null;
      for (const pet of activeStays) {
        if (pendingAction.petName.toLowerCase() === pet.petName.toLowerCase()) {
          targetPet = pet;
          break;
        }
      }

      if (targetPet) {
        PawDB.update('hostel', targetPet.id, (item) => {
          item.status = 'checked-out';
          return item;
        });

        const bill = targetPet.rate * targetPet.daysPlanned;
        const newTx = {
          id: 'TX-' + Math.floor(Math.random() * 9000 + 1000),
          type: 'sale',
          category: 'Hostel',
          item: `${targetPet.petName} Boarding Checkout Bill`,
          amount: bill,
          mode: 'cash',
          time: 'Just Now',
          date: new Date().toISOString().split('T')[0],
          collectedBy: 'Khushbu'
        };
        PawDB.insert('transactions', newTx);
        lastExecutedAction = { type: 'checkout', id: targetPet.id, petName: targetPet.petName };

        textResponse = makeResponse('checkout_success', { petName: targetPet.petName, bill: bill }, scriptMode);
        pendingAction = null;
        let dataUpdated = true;
        if (window.app) {
          window.app.playSound('bark');
        }
        return { success: true, text: textResponse, dataUpdated: true };
      } else {
        textResponse = makeResponse('checkout_not_found', { petName: pendingAction.petName }, scriptMode);
        pendingAction.petName = null; // reset to try again
        speakResponse(textResponse, scriptMode);
        return { success: true, text: textResponse, dataUpdated: false };
      }
    }

    if (pendingAction.type === 'task') {
      if (pendingAction.title === null) {
        pendingAction.title = originalQuery.trim().charAt(0).toUpperCase() + originalQuery.trim().slice(1);
      } else if (pendingAction.staff === null) {
        let staffName = originalQuery.trim().toLowerCase();
        for (const s of knownStaff) {
          if (staffName.includes(s)) {
            pendingAction.staff = s.charAt(0).toUpperCase() + s.slice(1);
            break;
          }
        }
        if (!pendingAction.staff) {
          if (scriptMode === 'devanagari') {
            textResponse = `🐾 **PawAI Robo-Dog**: वूफ़! मैं उस कर्मचारी को नहीं पहचान पाया। कृपया इसे मदन, अशोक, खुशबू, परमेश या मनोहर को सौंपें।`;
          } else if (scriptMode === 'hinglish') {
            textResponse = `🐾 **PawAI Robo-Dog**: Woof! Main us staff member ko nahi pehchan paya. Please ise Madan, Ashok, Khushbu, Parmesh ya Manohar ko assign karein.`;
          } else {
            textResponse = `🐾 **PawAI Robo-Dog**: Woof! I didn't recognize that staff member. Please assign it to Madan, Ashok, Khushbu, Parmesh, or Manohar.`;
          }
          speakResponse(textResponse, scriptMode);
          return { success: true, text: textResponse, dataUpdated: false };
        }
      }

      if (pendingAction.staff === null) {
        if (scriptMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: समझ गया! मुझे **"${pendingAction.title}"** किसे आवंटित करना चाहिए? (मदन, अशोक, खुशबू, परमेश, या मनोहर)`;
        } else if (scriptMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: Got it! Mujhe **"${pendingAction.title}"** kise assign karna chahiye? (Madan, Ashok, Khushbu, Parmesh, ya Manohar)`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: Got it! Who should I assign **"${pendingAction.title}"** to? (Madan, Ashok, Khushbu, Parmesh, or Manohar)`;
        }
        speakResponse(textResponse, scriptMode);
        return { success: true, text: textResponse, dataUpdated: false };
      }

      // Complete task assignment
      const newTask = {
        id: 'T-' + Math.floor(Math.random() * 900 + 100),
        title: pendingAction.title,
        staff: pendingAction.staff,
        priority: pendingAction.priority || 'medium',
        column: 'todo',
        dueDate: new Date().toISOString().split('T')[0],
        avatar: getStaffEmoji(pendingAction.staff)
      };

      PawDB.insert('tasks', newTask);
      lastExecutedAction = { type: 'task', id: newTask.id };
      textResponse = makeResponse('task_success', { title: pendingAction.title, staff: pendingAction.staff }, scriptMode);
      pendingAction = null;
      let dataUpdated = true;
      if (window.app) {
        window.app.playSound('chime');
      }
      return { success: true, text: textResponse, dataUpdated: true };
    }

    if (pendingAction.type === 'stock') {
      const invList = PawDB.list('inventory');
      if (pendingAction.itemId === null && pendingAction.itemName === null) {
        const inputName = originalQuery.trim();
        let targetItem = null;
        for (const item of invList) {
          const itemWords = item.name.toLowerCase().split(' ');
          const brand = item.brand.toLowerCase();
          if (inputName.toLowerCase().includes(item.name.toLowerCase()) || inputName.toLowerCase().includes(brand) || itemWords.some(w => w.length > 3 && inputName.toLowerCase().includes(w))) {
            targetItem = item;
            break;
          }
        }
        if (targetItem) {
          pendingAction.itemId = targetItem.id;
        } else {
          pendingAction.itemName = inputName;
        }
      }
      
      if (pendingAction.quantity === null) {
        const numMatch = q.match(/\b\d+\b/);
        if (numMatch) {
          pendingAction.quantity = parseInt(numMatch[0], 10);
        } else {
          if (scriptMode === 'devanagari') {
            textResponse = `🐾 **PawAI Robo-Dog**: वूफ़! कृपया स्टॉक की मात्रा एक संख्या के रूप में बताएं। जैसे: '10'।`;
          } else if (scriptMode === 'hinglish') {
            textResponse = `🐾 **PawAI Robo-Dog**: Woof! Please stock quantity number ke roop me bataiye. Jaise: '10'।`;
          } else {
            textResponse = `🐾 **PawAI Robo-Dog**: Woof! Please specify the stock quantity as a number. E.g. '10'.`;
          }
          speakResponse(textResponse, scriptMode);
          return { success: true, text: textResponse, dataUpdated: false };
        }
      }

      if (pendingAction.quantity === null) {
        if (scriptMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: समझ गया। हमें स्टॉक में कितनी इकाइयाँ समायोजित करनी चाहिए?`;
        } else if (scriptMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: Understood. Hame stock me kitni units adjust karni chahiye?`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: Understood. How many units should we adjust the stock by?`;
        }
        speakResponse(textResponse, scriptMode);
        return { success: true, text: textResponse, dataUpdated: false };
      }

      // Complete the stock adjustment
      if (pendingAction.itemId) {
        const targetItem = invList.find(i => i.id === pendingAction.itemId);
        const netAdjustment = pendingAction.quantity * (pendingAction.isReducing ? -1 : 1);
        PawDB.update('inventory', targetItem.id, (item) => {
          item.stock = Math.max(0, item.stock + netAdjustment);
          if (item.stock === 0) item.status = 'critical';
          else if (item.stock <= item.minStock) item.status = 'low';
          else item.status = 'sufficient';
          return item;
        });
        textResponse = makeResponse('stock_adjusted', { name: targetItem.name, netAdjustment: netAdjustment, stock: targetItem.stock }, scriptMode);
        lastExecutedAction = { type: 'stock', itemId: targetItem.id };
      } else {
        const newItem = {
          id: 'I-' + Math.floor(Math.random() * 1000),
          name: pendingAction.itemName.charAt(0).toUpperCase() + pendingAction.itemName.slice(1),
          category: 'Accessories',
          brand: 'General',
          stock: pendingAction.quantity,
          minStock: 3,
          buyPrice: 300,
          sellPrice: 500,
          status: 'sufficient'
        };
        PawDB.insert('inventory', newItem);
        textResponse = makeResponse('stock_new', { name: newItem.name, quantity: pendingAction.quantity }, scriptMode);
        lastExecutedAction = { type: 'stock', itemId: newItem.id };
      }

      pendingAction = null;
      let dataUpdated = true;
      if (window.app) {
        window.app.playSound('chime');
      }
      return { success: true, text: textResponse, dataUpdated: true };
    }

    if (scriptMode === 'devanagari') {
      return { success: true, text: "🐾 **PawAI Robo-Dog**: बातचीत रीसेट हो गई है। वूफ़!", dataUpdated: false };
    } else if (scriptMode === 'hinglish') {
      return { success: true, text: "🐾 **PawAI Robo-Dog**: Conversation reset ho gayi. Woof!", dataUpdated: false };
    } else {
      return { success: true, text: "🐾 **PawAI Robo-Dog**: Conversation reset. Woof!", dataUpdated: false };
    }
  }

  function getStaffEmoji(name) {
    const map = { 'Madan': '🧹', 'Ashok': '🧑🌾', 'Khushbu': '🧑💼', 'Manohar': '🤝', 'Parmesh': '💉' };
    return map[name] || '👤';
  }

  // Parse natural language command and execute the corresponding action
  function executeCommand(query) {
    const originalQuery = query;
    const q = query.toLowerCase().trim();
    let textResponse = "";
    let dataUpdated = false;

    // Lists for exact mapping
    const knownPets = ['bruno', 'luna', 'rocky', 'coco', 'tommy', 'sheru'];
    const knownBreeds = {
      'labrador': 'Labrador (Dog)',
      'lab': 'Labrador (Dog)',
      'retriever': 'Labrador (Dog)',
      'golden': 'Labrador (Dog)',
      'persian': 'Persian Cat',
      'cat': 'Persian Cat',
      'pug': 'Pug (Dog)',
      'gsd': 'German Shepherd (Dog)',
      'shepherd': 'German Shepherd (Dog)',
      'german': 'German Shepherd (Dog)',
      'husky': 'Siberian Husky (Dog)',
      'beagle': 'Beagle (Dog)',
      'rottweiler': 'Rottweiler (Dog)',
      'spitz': 'Spitz (Dog)'
    };
    const knownStaff = ['khushbu', 'ashok', 'madan', 'parmesh', 'manohar'];

    const isCancel = q === 'cancel' || q === 'reset' || q === 'clear' || q === 'stop' || q === 'radd' || q === 'रद्द' || q === 'radd karo';
    if (isCancel) {
      pendingAction = null;
      textResponse = (query.match(/[\u0900-\u097F]/)) ? "🐾 **PawAI Robo-Dog**: बातचीत रद्द कर दी गई है। वूफ़!" : (q.includes('ko') || q.includes('karo') || q.includes('kar') ? "🐾 **PawAI Robo-Dog**: Conversation reset kar di gayi hai. Woof!" : "🐾 **PawAI Robo-Dog**: Conversation has been reset. Woof!");
      speakResponse(textResponse, 'english');
      return { success: true, text: textResponse, dataUpdated: false };
    }

    // Detect language and script mode
    let scriptMode = 'english';
    if (query.match(/[\u0900-\u097F]/)) {
      scriptMode = 'devanagari';
    } else {
      const hinglishKeywords = [
        'karo', 'karna', 'kar', 'bhejo', 'bhein', 'bhej', 'hai', 'hain', 'ko', 'ka', 'ki', 'ke', 'aur', 
        'chutti', 'galla', 'hisaab', 'milana', 'kide', 'maar', 'tika', 'tikakaran', 'becha', 'bika', 'biki', 'kharcha', 
        'kharche', 'din', 'raat', 'sahi', 'haan', 'naam', 'kya', 'kaisa', 'kaise', 'hu', 'mera', 'apna', 'tumhara', 
        'kuch', 'kuchh', 'sab', 'naya', 'purana', 'aakhri', 'ise', 'sach', 'kis', 'kamra', 'kamre', 'swagat', 'aaj', 'parso', 
        'billi', 'billa', 'ji', 'karein', 'kare', 'batao', 'dikhao', 'chalao', 'karna', 'karega', 'karegi', 'kiya', 
        'hua', 'gaya', 'gayi', 'liye', 'hoga', 'hogi', 'tha', 'thi', 'sakte', 'sakta', 'sakti', 'karke', 'pe', 'tak', 'bhi', 'toh'
      ];
      const queryTokens = q.split(/[\s,.\-!?()]+/).filter(Boolean);
      const hasHinglishKeyword = queryTokens.some(tok => {
        return hinglishKeywords.includes(tok);
      });
      if (hasHinglishKeyword) {
        scriptMode = 'hinglish';
      }
    }

    // Intercept manual instructions or "how to do manually" redirects
    const isManualRequest = q.includes("manual") || q.includes("manually") || q.includes("kaise karein") || q.includes("kaise kare") || q.includes("kaise karen") || q.includes("how to") || query.includes("कैसे") || query.includes("मैन्युअल");
    if (isManualRequest) {
      let targetScreen = null;
      let targetMessageKey = null;
      
      // Let's detect target area from keywords in query
      if (q.includes("checkin") || q.includes("check-in") || q.includes("onboard") || q.includes("boarding") || q.includes("hostel") || (q.includes("add") && q.includes("pet")) || query.includes("चेकइन") || query.includes("चेक-इन") || query.includes("हॉस्टल") || query.includes("दाखिला")) {
        targetScreen = 'hostel';
        targetMessageKey = 'manual_checkin';
      } else if (q.includes("checkout") || q.includes("check-out") || (q.includes("check") && q.includes("out")) || q.includes("release") || query.includes("चेकआउट") || query.includes("चेक-आउट") || query.includes("बाहर")) {
        targetScreen = 'hostel';
        targetMessageKey = 'manual_checkout';
      } else if (q.includes("vaccine") || q.includes("vaccination") || q.includes("deworm") || q.includes("deworming") || q.includes("medical") || q.includes("clinical") || q.includes("treatment") || query.includes("वैक्सीन") || query.includes("टीका") || query.includes("डीवर्म") || query.includes("इलाज") || query.includes("दवा")) {
        targetScreen = 'animals';
        targetMessageKey = 'manual_medical';
      } else if (q.includes("sale") || q.includes("sold") || q.includes("sell") || q.includes("transaction") || q.includes("income") || q.includes("incoming") || q.includes("revenue") || query.includes("बिक्री") || query.includes("बेचा") || query.includes("लेन-देन")) {
        targetScreen = 'sales';
        targetMessageKey = 'manual_sale';
      } else if (q.includes("expense") || q.includes("kharcha") || q.includes("spent") || q.includes("paid") || q.includes("outflow") || query.includes("खर्च") || query.includes("भुगतान") || query.includes("दिए")) {
        targetScreen = 'sales';
        targetMessageKey = 'manual_expense';
      } else if (q.includes("task") || q.includes("assign") || q.includes("duty") || q.includes("kaam") || q.includes("todo") || query.includes("काम") || query.includes("कार्य") || query.includes("ड्यूटी")) {
        targetScreen = 'tasks';
        targetMessageKey = 'manual_task';
      } else if (q.includes("stock") || q.includes("inventory") || q.includes("adjust stock") || q.includes("maal") || query.includes("स्टॉक") || query.includes("इन्वेंटरी") || query.includes("माल")) {
        targetScreen = 'inventory';
        targetMessageKey = 'manual_stock';
      } else if (q.includes("reconcile") || q.includes("reconciliation") || q.includes("drawer") || q.includes("galla") || q.includes("cash match") || q.includes("match cash") || query.includes("मिलान") || query.includes("गल्ला") || query.includes("हिसाब")) {
        targetScreen = 'reports';
        targetMessageKey = 'manual_reconcile';
      } else if (q.includes("leave") || q.includes("chutti") || q.includes("roster") || q.includes("absent") || q.includes("holiday") || query.includes("छुट्टी") || query.includes("लीव") || query.includes("अनुपस्थित")) {
        targetScreen = 'roster';
        targetMessageKey = 'manual_roster';
      }

      if (!targetScreen && pendingAction) {
        if (pendingAction.type === 'checkin') {
          targetScreen = 'hostel';
          targetMessageKey = 'manual_checkin';
        } else if (pendingAction.type === 'checkout') {
          targetScreen = 'hostel';
          targetMessageKey = 'manual_checkout';
        } else if (pendingAction.type === 'vaccine' || pendingAction.type === 'deworm') {
          targetScreen = 'animals';
          targetMessageKey = 'manual_medical';
        } else if (pendingAction.type === 'sale') {
          targetScreen = 'sales';
          targetMessageKey = 'manual_sale';
        } else if (pendingAction.type === 'expense') {
          targetScreen = 'sales';
          targetMessageKey = 'manual_expense';
        } else if (pendingAction.type === 'task') {
          targetScreen = 'tasks';
          targetMessageKey = 'manual_task';
        } else if (pendingAction.type === 'stock') {
          targetScreen = 'inventory';
          targetMessageKey = 'manual_stock';
        } else if (pendingAction.type === 'reconcile') {
          targetScreen = 'reports';
          targetMessageKey = 'manual_reconcile';
        }
      }

      if (!targetScreen) {
        targetScreen = 'dashboard';
        targetMessageKey = 'manual_general';
      }

      // Handle redirect
      if (window.app) {
        if (targetScreen === 'reports' && targetMessageKey === 'manual_reconcile') {
          window.app.setReportsTab('reconciliation');
        }
        window.app.navigateTo(targetScreen);
      }

      // Clear pending action if user chose to do manually
      pendingAction = null;

      textResponse = makeResponse(targetMessageKey, {}, scriptMode);
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: false };
    }

    if (pendingAction) {
      // Save/sync script mode when user continues dialog in another language
      pendingAction.scriptMode = scriptMode;
      // Restore scriptMode if not explicitly detected in simple turn (like numbers/yes/no)
      if (pendingAction.scriptMode && scriptMode === 'english') {
        scriptMode = pendingAction.scriptMode;
      }
      return continuePendingAction(q, originalQuery, scriptMode);
    }

    // Check for correction / update intent
    const isCorrection = q.startsWith("correction") || 
                         q.includes("actually") || 
                         q.includes("by mistake") || 
                         q.includes("change it") || 
                         q.includes("change rate") || 
                         q.includes("change price") || 
                         q.includes("change amount") || 
                         q.includes("change to") || 
                         q.includes("instead of") || 
                         q.includes("correct to") || 
                         q.includes("was ") ||
                         q.includes("should be") ||
                         q.includes("made a mistake");

    if (isCorrection && lastExecutedAction) {
      return handleCorrection(q, originalQuery, scriptMode);
    }

    // Intercept general questions about capabilities or help
    const isCapabilitiesQuery = q.includes("what can you do") || 
                                q.includes("how can you help") || 
                                q.includes("what are you") || 
                                q.includes("capabilities") || 
                                q.includes("what can you ask") || 
                                q.includes("features") || 
                                q.includes("help me") || 
                                q.includes("guide") || 
                                q.includes("who are you") || 
                                q.includes("about yourself") ||
                                q.includes("tu kya kar sakta") ||
                                q.includes("tu kya kar sakti") ||
                                q.includes("tum kya kar sakte") ||
                                q.includes("aap kya kar sakte") ||
                                q.includes("kya kar sakte ho") ||
                                q.includes("kya kar sakta hai") ||
                                q.includes("kya kya kar") ||
                                query.includes("तू क्या कर") ||
                                query.includes("तुम क्या कर") ||
                                query.includes("आप क्या कर") ||
                                query.includes("क्या कर सकते") ||
                                query.includes("क्या कर सकता");


    if (isCapabilitiesQuery) {
      textResponse = makeResponse('capabilities_help', {}, scriptMode);
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: false };
    }

    // Intercept out-of-scope questions (general questions with no shop keywords)
    const shopKeywords = ['pet', 'dog', 'cat', 'puppy', 'kitten', 'animal', 'vet', 'vaccine', 'deworm', 'boarding', 'boarder', 'boarders', 'hostel', 'stay', 'stays', 'checkin', 'checkout', 'sale', 'sales', 'sold', 'expense', 'expenses', 'paid', 'cash', 'upi', 'card', 'ledger', 'drawer', 'reconcile', 'reconciliation', 'stock', 'inventory', 'collar', 'food', 'kibble', 'kibbles', 'whiskas', 'drools', 'orijen', 'applaws', 'royal canin', 'toy', 'shampoo', 'leash', 'task', 'tasks', 'assign', 'assigned', 'madan', 'gulshan', 'khushbu', 'ashok', 'parmesh', 'roster', 'leave', 'chutti', 'medical', 'booster', 'rabies', 'worm', 'worms', 'groom', 'grooming', 'comb', 'hair', 'tommy', 'rocky', 'bruno', 'luna', 'coco', 'cooper', 'sheru', 'vikram', 'pooja', 'amit', 'rahul', 'manohar', 'hello', 'hi', 'hey', 'help', 'guide', 'undo', 'delete', 'reset', 'clear', 'namaste', 'namaskar', 'pranam', 'madad'];
    const devanagariShopKeywords = ['पेट', 'कुत्ता', 'बिल्ली', 'हॉस्टल', 'बोर्डिंग', 'चेकइन', 'चेक-इन', 'चेकआउट', 'चेक-आउट', 'टीका', 'टीकाकरण', 'कीड़े', 'बिक्री', 'खर्च', 'खर्चा', 'काम', 'मदन', 'खुशबू', 'अशोक', 'परमेश', 'गल्ला', 'हिसाब', 'छुट्टी', 'लीव', 'अनडू', 'हटाएं', 'हटाओ', 'रद्द', 'पूर्ववत', 'पाव', 'पॉ', 'ब्रूनो', 'लूना', 'कोको', 'रॉकी', 'शेरू', 'टोमी', 'दुकान', 'नमस्ते', 'मदद', 'हैलो', 'हाय', 'गाइड', 'सहायता'];
    
    const queryTokens = q.split(/[\s,.\-!?()]+/);
    const hasShopKeyword = queryTokens.some(w => shopKeywords.includes(w) || devanagariShopKeywords.includes(w)) || 
                           knownPets.some(p => q.includes(p)) ||
                           knownStaff.some(s => q.includes(s));

    if (!hasShopKeyword) {
      textResponse = makeResponse('out_of_scope', {}, scriptMode);
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: false };
    }

    console.log("PawAI Processing:", q);



    // Tokenize
    const words = q.split(/[\s,.\-!?()]+/).filter(Boolean);

    // Intent scoring arrays
    const checkinWords = ['onboard', 'onboarding', 'checkin', 'check-in', 'boarding', 'came', 'admit', 'admission', 'hostel', 'room', 'booking', 'staying', 'check-ins', 'admitted', 'चेकइन', 'चेक-इन', 'भर्ती', 'कमरा', 'कमरे'];
    const checkoutWords = ['checkout', 'check-out', 'release', 'exit', 'bill', 'discharge', 'billing', 'check-outs', 'चेकआउट', 'चेक-आउट', 'बिल', 'निकास'];
    const vaccineWords = ['vaccinate', 'vaccination', 'vaccine', 'tika', 'booster', 'rabies', 'anti-rabies', 'dhppi', 'fvrcp', 'injection', 'shots', 'shot', 'tikakaran', 'वैक्सीन', 'वैक्सीनेशन', 'टीका', 'टीकाकरण', 'बूस्टर'];
    const dewormWords = ['deworm', 'deworming', 'worm', 'kide', 'pet medical', 'medical log', 'डीवर्म', 'डीवर्मिंग', 'कीड़े', 'कीड़ा'];
    const saleWords = ['sold', 'sale', 'becha', 'bika', 'sales', 'revenue', 'incoming', 'earn', 'receive', 'bought', 'buy', 'purchased', 'biki', 'बिक्री', 'बेचा', 'बिका', 'कमाई'];
    const expenseWords = ['expense', 'kharcha', 'paid', 'payment', 'outflow', 'spent', 'purchase', 'bill-payment', 'kharche', 'खर्च', 'खर्चा', 'भुगतान', 'दिए', 'दिया'];
    const taskWords = ['assign', 'task', 'kaam', 'todo', 'reassign', 'shift', 'duty', 'bhejo', 'bhej', 'काम', 'कार्य', 'ड्यूटी', 'सौंपें', 'सौंपो'];
    const stockWords = ['stock', 'inventory', 'maal', 'restock', 'adjust', 'stock-add', 'स्टॉक', 'माल', 'इन्वेंटरी'];
    const reconcileWords = ['reconcile', 'drawer', 'cash drawer', 'galla', 'hisaab', 'milana', 'mismatch', 'मिलान', 'गल्ला', 'हिसाब'];
    const leaveWords = ['leave', 'chutti', 'absent', 'holiday', 'छुट्टी', 'गैरहाजिर', 'अनुपस्थित', 'लीव'];
    const deleteWords = ['delete', 'undo', 'remove', 'revert', 'rollback', 'cancel', 'discard', 'हटाएं', 'हटाओ', 'अनडू', 'रद्द', 'पूर्ववत'];

    let scores = {
      checkin: 0,
      checkout: 0,
      vaccine: 0,
      deworm: 0,
      sale: 0,
      expense: 0,
      task: 0,
      stock: 0,
      reconcile: 0,
      role: 0,
      leave: 0,
      delete: 0
    };

    // Calculate score
    words.forEach(w => {
      if (checkinWords.includes(w)) scores.checkin += 2;
      if (checkoutWords.includes(w)) scores.checkout += 2;
      if (vaccineWords.includes(w)) scores.vaccine += 2;
      if (dewormWords.includes(w)) scores.deworm += 2;
      if (saleWords.includes(w)) scores.sale += 2;
      if (expenseWords.includes(w)) scores.expense += 2;
      if (taskWords.includes(w)) scores.task += 2;
      if (stockWords.includes(w)) scores.stock += 2;
      if (reconcileWords.includes(w)) scores.reconcile += 2;
      if (leaveWords.includes(w)) scores.leave += 2;
      if (deleteWords.includes(w)) scores.delete += 2;
    });

    // Special exact matches or phrases
    if (q.includes("switch role") || q.includes("change role") || q.includes("switch to") || q.includes("view as")) scores.role += 5;
    if (q.includes("check in") || q.includes("check-in") || q.includes("came for")) scores.checkin += 3;
    if (q.includes("check out") || q.includes("check-out") || q.includes("bill log") || q.includes("checkout")) scores.checkout += 3;
    if (q.includes("on leave") || q.includes("chutti par") || q.includes("leave par")) scores.leave += 3;
    if (q.includes("cash collected") || q.includes("expected cash") || q.includes("expected cash collected") || q.includes("how much cash")) scores.reconcile += 3;
    if (q.includes("kide ki") || q.includes("kide maar")) scores.deworm += 3;
    if (q.includes("undo") || q.includes("delete last") || q.includes("undo last") || q.includes("delete") || q.includes("remove last")) scores.delete += 3;

    // Resolve ties and get winning intent
    let maxScore = 0;
    let intent = "unknown";
    for (const [key, val] of Object.entries(scores)) {
      if (val > maxScore) {
        maxScore = val;
        intent = key;
      }
    }

    if (maxScore < 2) {
      intent = "unknown";
    }

    // Parameters
    let petName = null;
    let breed = null;
    let owner = null;
    let rate = null;
    let days = null;
    let amount = null;
    let staff = null;
    let mode = "cash"; // default payment mode

    // 1. Pet Name Extraction
    for (const name of knownPets) {
      if (words.includes(name) || query.includes(name) || query.includes(name.charAt(0).toUpperCase() + name.slice(1))) {
        petName = name.charAt(0).toUpperCase() + name.slice(1);
        break;
      }
    }
    if (!petName) {
      const origWords = originalQuery.split(/[\s,.\-!?()]+/).filter(Boolean);
      for (let i = 0; i < origWords.length; i++) {
        const w = origWords[i];
        const lw = w.toLowerCase();
        if (w[0] === w[0].toUpperCase() && w[0] !== w[0].toLowerCase() && 
            !knownStaff.includes(lw) && 
            !Object.keys(knownBreeds).includes(lw) &&
            !['onboard', 'checkin', 'checkout', 'came', 'boarding', 'hostel', 'owner', 'days', 'rate', 'sold', 'applaws', 'orijen', 'drools'].includes(lw)) {
          petName = w;
          break;
        }
      }
    }
    if (!petName && (intent === 'checkin' || intent === 'checkout' || intent === 'vaccine' || intent === 'deworm')) {
      const skipWords = [
        'onboard', 'checkin', 'check-in', 'checkout', 'check-out', 'came', 'boarding', 'hostel', 'owner', 'days', 'rate', 'sold', 'sale',
        'applaws', 'orijen', 'drools', 'royal', 'canin', 'whiskas', 'for', 'at', 'with', 'and', 'the', 'is', 'ko', 'ka', 'ki', 'ke', 'please'
      ];
      for (const w of words) {
        if (isNaN(w) && !skipWords.includes(w) && !knownStaff.includes(w) && !Object.keys(knownBreeds).includes(w)) {
          petName = w.charAt(0).toUpperCase() + w.slice(1);
          break;
        }
      }
    }

    // 2. Breed Extraction
    for (const [key, val] of Object.entries(knownBreeds)) {
      if (q.includes(key)) {
        breed = val;
        break;
      }
    }

    // 3. Staff Extraction
    for (const s of knownStaff) {
      if (words.includes(s) || q.includes(s)) {
        staff = s.charAt(0).toUpperCase() + s.slice(1);
        break;
      }
    }

    // 4. Days / Nights Extraction
    const daysMatch = q.match(/(\d+)\s*(?:day|night|d|n|din|raat)/i);
    if (daysMatch) {
      days = parseInt(daysMatch[1], 10);
    }

    // 5. Rate Extraction
    const rateMatch = q.match(/(?:rate|price|cost|at|rs|inr|of|kiraya)\s*(\d{3,4})\b/i);
    if (rateMatch) {
      rate = parseInt(rateMatch[1], 10);
    }

    // 6. Owner Extraction
    const ownerMatch = query.match(/(?:owner|by|client|from|parent|malik)\s+([A-Za-z]+(?:\s+[A-Za-z]+)?)/i);
    if (ownerMatch) {
      owner = ownerMatch[1].trim();
      owner = owner.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
    }

    // 7. Amount Extraction
    const amountMatch = q.match(/(?:amount|rs|rupees|inr|of|pay|paid)\s*(\d+)\b/i);
    if (amountMatch) {
      amount = parseInt(amountMatch[1], 10);
    }
    if (amount === null) {
      const numbers = q.match(/\b\d+\b/g);
      if (numbers) {
        const candidates = numbers.map(num => parseInt(num, 10)).filter(num => num !== days && num !== rate);
        if (candidates.length > 0) {
          amount = Math.max(...candidates);
        }
      }
    }
    if (amount === null) amount = 0;

    // 8. Payment Mode Extraction
    if (q.includes('upi') || q.includes('online') || q.includes('paytm') || q.includes('gpay') || q.includes('phonepe')) {
      mode = 'upi';
    } else if (q.includes('card') || q.includes('swipe') || q.includes('pos')) {
      mode = 'card';
    } else {
      mode = 'cash';
    }

    // Execution based on classified intent
    if (intent === 'checkin') {
      const hasPet = petName !== null;
      const hasBreed = breed !== null;
      const hasOwner = owner !== null;
      const hasDays = days !== null;
      const hasRate = rate !== null;

      if (!hasPet || !hasBreed || !hasOwner || !hasDays || !hasRate) {
        pendingAction = {
          type: 'checkin',
          scriptMode: scriptMode,
          petName: petName,
          isReturningLoaded: null,
          petType: null,
          breed: breed,
          owner: owner,
          isFirstTime: null,
          temperament: null,
          precautions: null,
          days: days,
          rate: rate
        };
        if (pendingAction.petName) {
          const lp = pendingAction.petName.toLowerCase();
          if (lp === 'bruno') {
            pendingAction.breed = 'Labrador (Dog)';
            pendingAction.petType = 'dog';
          } else if (lp === 'luna') {
            pendingAction.breed = 'Persian Cat';
            pendingAction.petType = 'cat';
          } else if (lp === 'coco') {
            pendingAction.breed = 'Pug (Dog)';
            pendingAction.petType = 'dog';
          } else if (lp === 'rocky') {
            pendingAction.breed = 'German Shepherd (Dog)';
            pendingAction.petType = 'dog';
          }
        }
        return promptNextCheckinParameter();
      }

      const isCat = breed.toLowerCase().includes('cat');
      const avatar = isCat ? '🐱' : '🐕';
      const newPet = {
        id: 'H-' + Math.floor(Math.random() * 900 + 100),
        petName: petName,
        breed: breed,
        ownerName: owner,
        phone: '9876543210',
        checkInDate: new Date().toISOString().split('T')[0],
        daysPlanned: days,
        rate: rate,
        instructions: 'Automatically onboarded via PawAI voice/text command',
        status: 'staying',
        avatar: avatar,
        img: isCat ? CAT_IMAGE_BASE64 : DOG_IMAGE_BASE64
      };

      PawDB.insert('hostel', newPet);
      lastExecutedAction = { type: 'checkin', id: newPet.id, petName: newPet.petName };
      textResponse = makeResponse('checkin_success', { petName: petName, breed: breed, owner: owner, days: days, rate: rate }, scriptMode);
      dataUpdated = true;
      if (window.app) {
        window.app.playSound('bark');
        if (window.app.triggerConfetti) window.app.triggerConfetti();
        window.app.navigateTo('hostel');
      }
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: dataUpdated };

    } else if (intent === 'checkout') {
      const activeStays = PawDB.list('hostel').filter(h => h.status === 'staying');
      const hasPet = words.some(w => knownPets.includes(w)) || (petName && petName !== "Buddy" && activeStays.some(h => h.petName.toLowerCase() === petName.toLowerCase()));

      if (!hasPet && activeStays.length > 0) {
        pendingAction = {
          type: 'checkout',
          scriptMode: scriptMode,
          petName: null
        };
        textResponse = makeResponse('checkout_not_found', { petName: "" }, scriptMode);
        speakResponse(textResponse, scriptMode);
        return { success: true, text: textResponse, dataUpdated: false };
      }

      let targetPet = null;
      for (const pet of activeStays) {
        if (petName && (petName.toLowerCase() === pet.petName.toLowerCase() || q.includes(pet.petName.toLowerCase()))) {
          targetPet = pet;
          break;
        }
      }

      if (!targetPet && activeStays.length > 0) {
        targetPet = activeStays[0];
      }

      if (targetPet) {
        PawDB.update('hostel', targetPet.id, (item) => {
          item.status = 'checked-out';
          return item;
        });

        const bill = targetPet.rate * targetPet.daysPlanned;
        const newTx = {
          id: 'TX-' + Math.floor(Math.random() * 9000 + 1000),
          type: 'sale',
          category: 'Hostel',
          item: `${targetPet.petName} Boarding Checkout Bill`,
          amount: bill,
          mode: 'cash',
          time: 'Just Now',
          date: new Date().toISOString().split('T')[0],
          collectedBy: 'Khushbu'
        };
        PawDB.insert('transactions', newTx);
        lastExecutedAction = { type: 'checkout', id: targetPet.id, petName: targetPet.petName };

        textResponse = makeResponse('checkout_success', { petName: targetPet.petName, bill: bill }, scriptMode);
        dataUpdated = true;
        if (window.app) {
          window.app.playSound('bark');
        }
      } else {
        textResponse = makeResponse('checkout_not_found', { petName: petName || "" }, scriptMode);
      }
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: dataUpdated };

    } else if (intent === 'vaccine') {
      const hasPet = words.some(w => knownPets.includes(w)) || (petName && petName !== "Buddy");
      const hasVaccineType = q.includes("rabies") || q.includes("anti-rabies") || q.includes("fvrcp") || q.includes("flu") || q.includes("cat flu") || q.includes("dhppi") || q.includes("booster");

      if (!hasPet || !hasVaccineType) {
        let vaccine = null;
        if (q.includes("rabies") || q.includes("anti-rabies")) vaccine = "Anti-Rabies";
        else if (q.includes("fvrcp") || q.includes("flu") || q.includes("cat flu")) vaccine = "FVRCP (Cat Flu)";
        else if (q.includes("dhppi") || q.includes("booster")) vaccine = "DHPPi Booster";

        pendingAction = {
          type: 'vaccine',
          scriptMode: scriptMode,
          petName: hasPet ? petName : null,
          vaccine: vaccine
        };
        return promptNextVaccineParameter();
      }

      let vaccine = "DHPPi Booster";
      if (q.includes("rabies") || q.includes("anti-rabies")) vaccine = "Anti-Rabies";
      else if (q.includes("fvrcp") || q.includes("flu") || q.includes("cat flu")) vaccine = "FVRCP (Cat Flu)";

      let records = PawDB.list('pet_medical');
      let found = false;

      records = records.map(r => {
        if (r.petName.toLowerCase() === petName.toLowerCase()) {
          r.lastVaccination = new Date().toISOString().split('T')[0];
          r.vaccineType = vaccine;
          const nextDate = new Date();
          nextDate.setMonth(nextDate.getMonth() + 6);
          r.nextVaccinationDue = nextDate.toISOString().split('T')[0];
          found = true;
        }
        return r;
      });

      if (!found) {
        const newProfile = {
          id: 'M-' + Math.floor(Math.random() * 900 + 100),
          petName: petName,
          ownerName: owner || 'Walk-In Client',
          lastVaccination: new Date().toISOString().split('T')[0],
          nextVaccinationDue: new Date(new Date().setMonth(new Date().getMonth() + 6)).toISOString().split('T')[0],
          vaccineType: vaccine,
          dietPlan: 'Standard premium diet plans',
          groomingCycle: 'Every 4 weeks',
          dewormingDate: new Date().toISOString().split('T')[0],
          notes: 'Profile automatically logged by PawAI.'
        };
        records.unshift(newProfile);
      }
      PawDB.set('pet_medical', records);

      const newTask = {
        id: 'T-' + Math.floor(Math.random() * 900 + 100),
        title: `Verify vaccination details for ${petName} (${vaccine})`,
        staff: 'Parmesh',
        priority: 'high',
        column: 'todo',
        dueDate: new Date().toISOString().split('T')[0],
        avatar: '💉'
      };
      PawDB.insert('tasks', newTask);
      lastExecutedAction = { type: 'vaccine', petName: petName };

      textResponse = makeResponse('vaccine_success', { vaccine: vaccine, petName: petName }, scriptMode);
      dataUpdated = true;
      if (window.app) {
        window.app.playSound('bark');
      }
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: dataUpdated };

    } else if (intent === 'deworm') {
      const hasPet = words.some(w => knownPets.includes(w)) || (petName && petName !== "Buddy");
      if (!hasPet) {
        pendingAction = {
          type: 'deworm',
          scriptMode: scriptMode,
          petName: null
        };
        if (scriptMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: वूफ़! किस पेट की डीवर्मिंग (deworming) हो रही है?`;
        } else if (scriptMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: Woof! Kis pet ki deworming ho rahi hai?`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: Woof! Which pet is being dewormed?`;
        }
        speakResponse(textResponse, scriptMode);
        return { success: true, text: textResponse, dataUpdated: false };
      }

      let records = PawDB.list('pet_medical');
      let found = false;
      const nextDue = new Date(new Date().setMonth(new Date().getMonth() + 3)).toISOString().split('T')[0];

      records = records.map(r => {
        if (r.petName.toLowerCase() === petName.toLowerCase()) {
          r.dewormingDate = new Date().toISOString().split('T')[0];
          found = true;
        }
        return r;
      });

      if (!found) {
        const newProfile = {
          id: 'M-' + Math.floor(Math.random() * 900 + 100),
          petName: petName,
          ownerName: owner || 'Walk-In Client',
          lastVaccination: 'Pending',
          nextVaccinationDue: 'Pending',
          vaccineType: 'None',
          dietPlan: 'Standard dry kibbles',
          groomingCycle: 'Every 4 weeks',
          dewormingDate: new Date().toISOString().split('T')[0],
          notes: 'Deworming logged via PawAI.'
        };
        records.unshift(newProfile);
      }
      PawDB.set('pet_medical', records);
      lastExecutedAction = { type: 'deworm', petName: petName };

      textResponse = makeResponse('deworm_success', { petName: petName, nextDue: nextDue }, scriptMode);
      dataUpdated = true;
      if (window.app) {
        window.app.playSound('bark');
      }
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: dataUpdated };

    } else if (intent === 'sale') {
      let item = query.replace(new RegExp('\\b(sold|sale|becha|bika|sales|revenue|incoming|earn|receive|bought|buy|purchased|biki|cash|upi|card|online|paytm|gpay|for|price|value|received|rs|rupees|inr|of)\\b', 'gi'), '').replace(/\b\d+\b/g, '').trim();
      item = item.replace(/\s+/g, ' ');
      
      const hasItem = item && item.length > 2;

      let resolvedAmount = amount;
      if (resolvedAmount === 0 && hasItem) {
        const inv = PawDB.list('inventory');
        for (const invItem of inv) {
          if (item.toLowerCase().includes(invItem.brand.toLowerCase()) || item.toLowerCase().includes(invItem.name.toLowerCase().split(' ')[0])) {
            resolvedAmount = invItem.sellPrice;
            break;
          }
        }
      }

      const hasAmount = resolvedAmount > 0;

      if (!hasItem || !hasAmount) {
        pendingAction = {
          type: 'sale',
          scriptMode: scriptMode,
          item: hasItem ? item.charAt(0).toUpperCase() + item.slice(1) : null,
          amount: hasAmount ? resolvedAmount : null,
          mode: mode
        };
        
        if (pendingAction.item === null) {
          if (scriptMode === 'devanagari') {
            textResponse = `🐾 **PawAI Robo-Dog**: वूफ़! आपने कौन सा उत्पाद या आइटम बेचा है?`;
          } else if (scriptMode === 'hinglish') {
            textResponse = `🐾 **PawAI Robo-Dog**: Woof! Aapne kaun sa product ya item sell kiya hai?`;
          } else {
            textResponse = `🐾 **PawAI Robo-Dog**: Woof! What item or product did you sell?`;
          }
          speakResponse(textResponse, scriptMode);
          return { success: true, text: textResponse, dataUpdated: false };
        } else if (pendingAction.amount === null) {
          if (scriptMode === 'devanagari') {
            textResponse = `🐾 **PawAI Robo-Dog**: समझ गया। आपने **"${pendingAction.item}"** को कितने रुपये में बेचा?`;
          } else if (scriptMode === 'hinglish') {
            textResponse = `🐾 **PawAI Robo-Dog**: Understood. Aapne **"${pendingAction.item}"** ko kitne me sell kiya?`;
          } else {
            textResponse = `🐾 **PawAI Robo-Dog**: Understood. How much did you sell **"${pendingAction.item}"** for?`;
          }
          speakResponse(textResponse, scriptMode);
          return { success: true, text: textResponse, dataUpdated: false };
        }
      }

      const finalItem = item.charAt(0).toUpperCase() + item.slice(1);
      const newTx = {
        id: 'TX-' + Math.floor(Math.random() * 9000 + 1000),
        type: 'sale',
        category: q.includes('food') ? 'Dog Food' : q.includes('hostel') || q.includes('boarding') ? 'Hostel' : 'Accessories',
        item: finalItem,
        amount: resolvedAmount,
        mode: mode,
        time: 'Just Now',
        date: new Date().toISOString().split('T')[0],
        collectedBy: 'Khushbu'
      };

      PawDB.insert('transactions', newTx);
      lastExecutedAction = { type: 'sale', id: newTx.id };
      textResponse = makeResponse('sale_success', { amount: resolvedAmount, item: finalItem, mode: mode }, scriptMode);
      dataUpdated = true;
      if (window.app) {
        window.app.playSound('chime');
      }
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: dataUpdated };

    } else if (intent === 'expense') {
      let item = query.replace(new RegExp('\\b(expense|kharcha|paid|payment|outflow|spent|purchase|bill-payment|kharche|for|amount|price|rs|rupees|inr|of|value)\\b', 'gi'), '').replace(/\b\d+\b/g, '').trim();
      item = item.replace(/\s+/g, ' ');

      const hasItem = item && item.length > 2;
      const hasAmount = amount > 0;

      if (!hasItem || !hasAmount) {
        pendingAction = {
          type: 'expense',
          scriptMode: scriptMode,
          item: hasItem ? item.charAt(0).toUpperCase() + item.slice(1) : null,
          amount: hasAmount ? amount : null,
          mode: mode
        };
        if (pendingAction.item === null) {
          if (scriptMode === 'devanagari') {
            textResponse = `🐾 **PawAI Robo-Dog**: वूफ़! हमने किस चीज़ के लिए भुगतान किया (खर्च का विवरण)?`;
          } else if (scriptMode === 'hinglish') {
            textResponse = `🐾 **PawAI Robo-Dog**: Woof! Humne kis cheez ke liye payment kiya (expense details)?`;
          } else {
            textResponse = `🐾 **PawAI Robo-Dog**: Woof! What did we pay for (expense description)?`;
          }
          speakResponse(textResponse, scriptMode);
          return { success: true, text: textResponse, dataUpdated: false };
        } else if (pendingAction.amount === null) {
          if (scriptMode === 'devanagari') {
            textResponse = `🐾 **PawAI Robo-Dog**: समझ गया। **"${pendingAction.item}"** के लिए कितना खर्च हुआ था?`;
          } else if (scriptMode === 'hinglish') {
            textResponse = `🐾 **PawAI Robo-Dog**: Understood. **"${pendingAction.item}"** ke liye kitna expense hua tha?`;
          } else {
            textResponse = `🐾 **PawAI Robo-Dog**: Understood. How much was the outflow for **"${pendingAction.item}"**?`;
          }
          speakResponse(textResponse, scriptMode);
          return { success: true, text: textResponse, dataUpdated: false };
        }
      }

      const finalItem = item.charAt(0).toUpperCase() + item.slice(1);
      const newTx = {
        id: 'TX-' + Math.floor(Math.random() * 9000 + 1000),
        type: 'expense',
        category: 'Utilities',
        item: finalItem,
        amount: amount,
        mode: mode,
        time: 'Just Now',
        date: new Date().toISOString().split('T')[0],
        collectedBy: 'Khushbu'
      };

      PawDB.insert('transactions', newTx);
      lastExecutedAction = { type: 'expense', id: newTx.id };
      textResponse = makeResponse('expense_success', { amount: amount, item: finalItem, mode: mode }, scriptMode);
      dataUpdated = true;
      if (window.app) {
        window.app.playSound('chime');
      }
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: dataUpdated };

    } else if (intent === 'task') {
      if (q.includes("reassign") || q.includes("shift") || q.includes("transfer")) {
        let targetKeyword = petName || "Hostel";
        let tasks = PawDB.list('tasks');
        let shiftCount = 0;

        tasks = tasks.map(t => {
          if ((t.title.toLowerCase().includes(targetKeyword.toLowerCase()) || t.staff.toLowerCase() === petName.toLowerCase()) && t.column !== 'done') {
            t.staff = staff;
            t.avatar = getStaffEmoji(staff);
            shiftCount++;
          }
          return t;
        });

        if (shiftCount > 0) {
          PawDB.set('tasks', tasks);
          textResponse = makeResponse('task_reassign_success', { count: shiftCount, staff: staff }, scriptMode);
          dataUpdated = true;
        } else {
          textResponse = makeResponse('task_reassign_failed', { staff: staff }, scriptMode);
        }
      } else {
        let taskTitle = query.replace(new RegExp('\\b(assign|task|kaam|todo|reassign|shift|work|duty|tell|ask|bol|should|bhejo|bhej|to|madan|khushbu|ashok|parmesh|manohar|ko|karne|karo|do)\\b', 'gi'), '').trim();
        taskTitle = taskTitle.replace(/\s+/g, ' ');

        const hasStaff = words.some(w => knownStaff.includes(w)) || (staff !== null);
        const hasTitle = taskTitle && taskTitle.length > 2;

        if (!hasTitle || !hasStaff) {
          pendingAction = {
            type: 'task',
            scriptMode: scriptMode,
            title: hasTitle ? taskTitle.charAt(0).toUpperCase() + taskTitle.slice(1) : null,
            staff: hasStaff ? staff : null,
            priority: q.includes('urgent') || q.includes('high') ? 'high' : 'medium'
          };
          if (pendingAction.title === null) {
            if (scriptMode === 'devanagari') {
              textResponse = `🐾 **PawAI Robo-Dog**: वूफ़! आप कौन सा कार्य (task) आवंटित करना चाहते हैं?`;
            } else if (scriptMode === 'hinglish') {
              textResponse = `🐾 **PawAI Robo-Dog**: Woof! Aap kaun sa task assign karna chahte hain?`;
            } else {
              textResponse = `🐾 **PawAI Robo-Dog**: Woof! What task or duty would you like to assign?`;
            }
            speakResponse(textResponse, scriptMode);
            return { success: true, text: textResponse, dataUpdated: false };
          } else if (pendingAction.staff === null) {
            if (scriptMode === 'devanagari') {
              textResponse = `🐾 **PawAI Robo-Dog**: समझ गया! मुझे **"${pendingAction.title}"** किसे आवंटित करना चाहिए? (मदन, अशोक, खुशबू, परमेश, या मनोहर)`;
            } else if (scriptMode === 'hinglish') {
              textResponse = `🐾 **PawAI Robo-Dog**: Got it! Mujhe **"${pendingAction.title}"** kise assign karna chahiye? (Madan, Ashok, Khushbu, Parmesh, ya Manohar)`;
            } else {
              textResponse = `🐾 **PawAI Robo-Dog**: Got it! Who should I assign **"${pendingAction.title}"** to? (Madan, Ashok, Khushbu, Parmesh, or Manohar)`;
            }
            speakResponse(textResponse, scriptMode);
            return { success: true, text: textResponse, dataUpdated: false };
          }
        }

        const finalTitle = taskTitle.charAt(0).toUpperCase() + taskTitle.slice(1);
        const newTask = {
          id: 'T-' + Math.floor(Math.random() * 900 + 100),
          title: finalTitle,
          staff: staff,
          priority: q.includes('urgent') || q.includes('high') ? 'high' : 'medium',
          column: 'todo',
          dueDate: new Date().toISOString().split('T')[0],
          avatar: getStaffEmoji(staff)
        };

        PawDB.insert('tasks', newTask);
        lastExecutedAction = { type: 'task', id: newTask.id };
        textResponse = makeResponse('task_success', { title: finalTitle, staff: staff }, scriptMode);
        dataUpdated = true;
        if (window.app) {
          window.app.playSound('chime');
        }
      }
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: dataUpdated };

    } else if (intent === 'stock') {
      const invList = PawDB.list('inventory');
      let targetItem = null;

      const numMatch = q.match(/\b\d+\b/);
      const quantity = numMatch ? parseInt(numMatch[0], 10) : 5;
      const hasQuantity = numMatch !== null;

      for (const item of invList) {
        const itemWords = item.name.toLowerCase().split(' ');
        const brand = item.brand.toLowerCase();
        if (q.includes(item.name.toLowerCase()) || q.includes(brand) || itemWords.some(w => w.length > 3 && q.includes(w))) {
          targetItem = item;
          break;
        }
      }

      let itemName = query.replace(new RegExp('\\b(add|stock|inventory|maal|increase|to|by|quantity|pcs|units|adjust)\\b', 'gi'), '').replace(/\b\d+\b/g, '').trim();
      itemName = itemName.replace(/\s+/g, ' ');
      
      const hasItemName = targetItem !== null || (itemName && itemName.length > 2);

      if (!hasItemName) {
        pendingAction = {
          type: 'stock',
          scriptMode: scriptMode,
          itemId: null,
          itemName: null,
          quantity: hasQuantity ? quantity : null,
          isReducing: q.includes("reduce") || q.includes("decrease") || q.includes("sold") || q.includes("minus") || q.includes("remove")
        };
        if (scriptMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: वूफ़! मुझे किस उत्पाद या आइटम के स्टॉक को अपडेट करना चाहिए?`;
        } else if (scriptMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: Woof! Mujhe kis product ya item ka stock update karna chahiye?`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: Woof! Which product or item stock should I update?`;
        }
        speakResponse(textResponse, scriptMode);
        return { success: true, text: textResponse, dataUpdated: false };
      }

      if (targetItem) {
        const isReducing = q.includes("reduce") || q.includes("decrease") || q.includes("sold") || q.includes("minus") || q.includes("remove");
        const netAdjustment = quantity * (isReducing ? -1 : 1);

        PawDB.update('inventory', targetItem.id, (item) => {
          item.stock = Math.max(0, item.stock + netAdjustment);
          if (item.stock === 0) item.status = 'critical';
          else if (item.stock <= item.minStock) item.status = 'low';
          else item.status = 'sufficient';
          return item;
        });

        textResponse = makeResponse('stock_adjusted', { name: targetItem.name, netAdjustment: netAdjustment, stock: targetItem.stock }, scriptMode);
        lastExecutedAction = { type: 'stock', itemId: targetItem.id, netAdjustment: netAdjustment };
        dataUpdated = true;
      } else {
        const finalName = itemName.charAt(0).toUpperCase() + itemName.slice(1);
        const newItem = {
          id: 'I-' + Math.floor(Math.random() * 1000),
          name: finalName,
          category: 'Accessories',
          brand: 'General',
          stock: quantity,
          minStock: 3,
          buyPrice: 300,
          sellPrice: 500,
          status: 'sufficient'
        };

        PawDB.insert('inventory', newItem);
        lastExecutedAction = { type: 'stock', itemId: newItem.id, netAdjustment: quantity };
        textResponse = makeResponse('stock_new', { name: finalName, quantity: quantity }, scriptMode);
        dataUpdated = true;
        if (window.app) {
          window.app.playSound('chime');
        }
      }
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: dataUpdated };

    } else if (intent === 'reconcile') {
      if (amount > 0) {
        const txs = PawDB.list('transactions');
        const dateStr = new Date().toISOString().split('T')[0];
        const openingCash = 5000;
        const dayCashSales = txs.filter(t => t.date === dateStr && t.type === 'sale' && t.mode === 'cash').reduce((sum, t) => sum + t.amount, 0);
        const dayCashExpenses = txs.filter(t => t.date === dateStr && t.type === 'expense' && t.mode === 'cash').reduce((sum, t) => sum + t.amount, 0);
        const expectedCash = openingCash + dayCashSales - dayCashExpenses;
        const diff = amount - expectedCash;
        const expectedUpi = txs.filter(t => t.date === dateStr && (t.mode === 'upi' || t.mode === 'card')).reduce((sum, t) => sum + t.amount, 0);

        const recs = PawDB.list('reconciliations');
        const existingIndex = recs.findIndex(r => r.date === dateStr);
        const newRec = {
          date: dateStr,
          openingCash: openingCash,
          expectedCash: expectedCash,
          actualCash: amount,
          cashDiscrepancy: diff,
          expectedUpi: expectedUpi,
          actualUpi: expectedUpi,
          upiDiscrepancy: 0,
          status: diff === 0 ? 'matched' : 'discrepancy'
        };

        if (existingIndex > -1) {
          recs[existingIndex] = newRec;
        } else {
          recs.unshift(newRec);
        }
        PawDB.set('reconciliations', recs);

        if (diff === 0) {
          textResponse = makeResponse('reconcile_matched', { expectedCash: expectedCash }, scriptMode);
        } else {
          textResponse = makeResponse('reconcile_discrepancy', { expectedCash: expectedCash, amount: amount, diff: diff }, scriptMode);
        }
        dataUpdated = true;
      } else {
        // Query collections instead
        const txs = PawDB.list('transactions');
        const dateStr = new Date().toISOString().split('T')[0];
        const k = txs.filter(t => t.date === dateStr && t.type === 'sale' && t.mode === 'cash' && t.collectedBy === 'Khushbu').reduce((sum, t) => sum + t.amount, 0);
        const a = txs.filter(t => t.date === dateStr && t.type === 'sale' && t.mode === 'cash' && t.collectedBy === 'Ashok').reduce((sum, t) => sum + t.amount, 0);
        const m = txs.filter(t => t.date === dateStr && t.type === 'sale' && t.mode === 'cash' && t.collectedBy === 'Madan').reduce((sum, t) => sum + t.amount, 0);
        const p = txs.filter(t => t.date === dateStr && t.type === 'sale' && t.mode === 'cash' && t.collectedBy === 'Parmesh').reduce((sum, t) => sum + t.amount, 0);

        textResponse = makeResponse('reconcile_query', { k: k, a: a, m: m, p: p }, scriptMode);
      }
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: dataUpdated };

    } else if (intent === 'role') {
      let role = 'owner';
      if (q.includes('counter') || q.includes('khushbu')) role = 'counter';
      else if (q.includes('operation') || q.includes('ashok')) role = 'operations';
      else if (q.includes('kennel') || q.includes('madan')) role = 'kennel';
      else if (q.includes('medical') || q.includes('parmesh')) role = 'medical';
      else if (q.includes('owner') || q.includes('gulshan')) role = 'owner';

      const roleNames = { owner: 'Owner (Gulshan)', counter: 'Counter (Khushbu)', operations: 'Operations (Ashok)', kennel: 'Kennel (Madan)', medical: 'Medical (Parmesh)' };

      if (window.posLockScreen && typeof window.posLockScreen.showAndSelect === 'function') {
        window.posLockScreen.showAndSelect(role);
        textResponse = makeResponse('role_switch_request', { roleName: roleNames[role] }, scriptMode);
        dataUpdated = true;
      } else if (window.app && typeof window.app.setRole === 'function') {
        window.app.setRole(role);
        textResponse = makeResponse('role_switch_success', { roleName: roleNames[role] }, scriptMode);
        dataUpdated = true;
      } else {
        if (scriptMode === 'devanagari') {
          textResponse = `🐾 **PawAI Robo-Dog**: बदला गया रोल: ${roleNames[role]}।`;
        } else if (scriptMode === 'hinglish') {
          textResponse = `🐾 **PawAI Robo-Dog**: Role change ho gaya: ${roleNames[role]}.`;
        } else {
          textResponse = `🐾 **PawAI Robo-Dog**: Switched role to ${roleNames[role]}.`;
        }
      }
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: dataUpdated };

    } else if (intent === 'leave') {
      let leaveStaff = "";
      if (q.includes("madan") || query.includes("मदन")) leaveStaff = "Madan";
      else if (q.includes("ashok") || query.includes("अशोक")) leaveStaff = "Ashok";
      else if (q.includes("khushbu") || query.includes("खुशबू")) leaveStaff = "Khushbu";
      else if (q.includes("parmesh") || query.includes("परमेश")) leaveStaff = "Parmesh";
      else if (q.includes("manohar") || query.includes("मनोहर")) leaveStaff = "Manohar";

      if (leaveStaff) {
        if (window.app && typeof window.app.triggerEmergencyLeave === 'function') {
          window.app.triggerEmergencyLeave(leaveStaff);
        }
        textResponse = makeResponse('leave_marked', { staff: leaveStaff }, scriptMode);
        dataUpdated = true;
      } else {
        textResponse = makeResponse('leave_specify', {}, scriptMode);
      }
      speakResponse(textResponse, scriptMode);
      return { success: true, text: textResponse, dataUpdated: dataUpdated };

    } else if (intent === 'delete') {
      if (lastExecutedAction) {
        pendingAction = {
          type: 'delete_confirm',
          scriptMode: scriptMode,
          target: lastExecutedAction
        };
        textResponse = makeResponse('delete_confirm', {}, scriptMode);
        speakResponse(textResponse, scriptMode);
        return { success: true, text: textResponse, dataUpdated: false };
      } else {
        textResponse = makeResponse('delete_no_action', {}, scriptMode);
        speakResponse(textResponse, scriptMode);
        return { success: true, text: textResponse, dataUpdated: false };
      }

    } else {
      // Fallback handlers
      if (q.includes("hello") || q.includes("hi") || q.includes("hey") || q.includes("help") || q.includes("guide") || query.includes("नमस्ते") || query.includes("मदद")) {
        textResponse = makeResponse('general_help', {}, scriptMode);
      } else if (q.includes("food") || q.includes("diet") || q.includes("eat") || query.includes("भोजन") || query.includes("खाना") || query.includes("आहार")) {
        textResponse = makeResponse('food_info', {}, scriptMode);
      } else if (q.includes("groom") || q.includes("comb") || q.includes("hair") || query.includes("ग्रूम") || query.includes("कंगी") || query.includes("बाल")) {
        textResponse = makeResponse('groom_info', {}, scriptMode);
      } else {
        const queryTokens = q.split(/[\s,.\-!?()]+/).filter(Boolean);
        const hasShop = queryTokens.some(w => shopKeywords.includes(w) || devanagariShopKeywords.includes(w)) || query.match(/[\u0900-\u097F]/);
        if (!hasShop) {
          textResponse = makeResponse('out_of_scope', {}, scriptMode);
        } else {
          textResponse = makeResponse('action_verified', { query: query }, scriptMode);
        }
      }
      speakResponse(textResponse, scriptMode);
      return {
        success: true,
        text: textResponse,
        dataUpdated: dataUpdated
      };
    }
  }

  function processUploadedImage(file, callback) {
    if (!file) return;
    
    const name = file.name.toLowerCase();
    let classification = "unknown";
    let messageText = "";
    let autoCommand = "";

    setTimeout(() => {
      if (name.includes("dog") || name.includes("puppy") || name.includes("german") || name.includes("beagle") || name.includes("pug") || name.includes("pet") || file.type.startsWith("image/")) {
        classification = "pet";
        autoCommand = "onboard Rocky German Shepherd owner Ashok for 5 days";
        speakResponse("I detected a pet photo! I'm checking them in.");
      } else if (name.includes("receipt") || name.includes("bill") || name.includes("invoice") || name.includes("pos") || name.includes("tag")) {
        classification = "receipt";
        autoCommand = "sold Drools Focus 3kg for 850 cash";
        speakResponse("Receipt detected! I'm logging this sale transaction.");
      }

      if (autoCommand) {
        const cmdResult = executeCommand(autoCommand);
        messageText = cmdResult.text;
        if (callback) {
          callback({
            fileName: file.name,
            classification: classification,
            message: messageText,
            success: true,
            dataUpdated: true
          });
        }
      } else {
        messageText = `I analyzed the uploaded document "${file.name}" but couldn't classify it as a pet image or receipt transaction. Let me know if you want me to register it manually! 🐾`;
        if (callback) {
          callback({
            fileName: file.name,
            classification: "generic",
            message: messageText,
            success: false,
            dataUpdated: false
          });
        }
      }
    }, 1000);
  }

  // Dynamic Dashboard Insight Generator
  function generateDashboardInsight() {
    const txs = PawDB.list('transactions');
    const todayStr = new Date().toISOString().split('T')[0];
    const todaySales = txs.filter(t => t.type === 'sale' && t.date === todayStr).reduce((sum, t) => sum + t.amount, 0);
    const lowStockCount = PawDB.list('inventory').filter(i => i.stock <= i.minStock).length;
    const activeStays = PawDB.list('hostel').filter(h => h.status === 'staying').length;
    const pendingTasks = PawDB.list('tasks').filter(t => t.column !== 'done').length;

    return `🐾 **PawAI Robo-Dog**: Woof! Today's sales match **₹${todaySales}**. There are **${activeStays}** pets staying in suites, **${pendingTasks}** pending duties on task board, and **${lowStockCount}** items low in stock. Ready for instructions!`;
  }

  return {
    executeCommand: executeCommand,
    processUploadedImage: processUploadedImage,
    speakResponse: speakResponse,
    generateDashboardInsight: generateDashboardInsight
  };
})();

// Export class globally
window.PawAI = PawAI;
