import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'romantic-christmas-lang'

const TRANSLATIONS = {
  en: {
    pageTitle: 'Merry Christmas, My Love ❤️',
    welcome: {
      badge: 'A Romantic Christmas Surprise',
      greetingPrefix: 'Merry Christmas,',
      name: 'Seng Kimchou',
      subtitle: 'I have prepared something special just for you...',
      smallText: 'A little gift from my heart to yours.',
      cta: 'Open Your Surprise 🎁',
      tapGift: 'Tap to open',
      giftAria: 'Open your surprise gift',
    },
    modal: {
      closeAria: 'Close popup',
      title: '🎄✨ A LITTLE SURPRISE FOR YOU ✨🎄',
      line1: 'Someone special has prepared something for you.',
      line2: 'Are you ready to open your Christmas gift, my love?',
      yesBtn: '❤️ YES, OPEN IT!',
      laterBtn: '💌 MAYBE LATER',
    },
    giftBox: {
      eyebrow: 'Especially For You',
      titleOpenedPre: 'Your Gift Is',
      titleOpenedHighlight: 'Unwrapped',
      titleClosedPre: 'Tap Your',
      titleClosedHighlight: 'Christmas Gift',
      descOpened: 'Golden light, floating hearts, and a love letter straight from my heart.',
      descClosed: 'Click the crimson box below to untie the golden ribbon and reveal what awaits inside.',
      openBtn: 'Open Gift Box',
      readLetter: 'Read Your Love Letter',
      ariaOpened: 'Gift box is open',
      ariaClosed: 'Click to open Christmas gift box',
    },
    loveLetter: {
      eyebrow: 'From My Heart To Yours',
      heading: 'To My Special Person ❤️',
      lines: [
        'My Love,',
        "I don't know how to describe how much you mean to me, but I want you to know that you are one of the most beautiful parts of my life.",
        'Your smile makes my day brighter. Your voice makes my heart feel peaceful. Every moment with you becomes a beautiful memory that I never want to forget.',
        "This Christmas, I don't need a perfect gift, because having you in my life is already the greatest gift I could ever ask for.",
        'Even when we have difficult days, I promise to keep choosing you, supporting you, understanding you, and loving you.',
        "I don't promise that every day will be perfect, but I promise that my feelings for you are real.",
        'Thank you for being part of my life.',
        'You are my today, my tomorrow, and my favorite forever.',
      ],
      signature: 'I LOVE YOU SO MUCH ❤️',
      showAll: 'Show Full Letter',
      continueBtn: 'Continue Our Memories ❤️',
    },
    lovePromise: {
      heading: 'My Promises to You ❤️',
      subtitle: 'These are not just words. They are promises from my heart.',
      readBtn: 'Read My Promises ❤️',
      readAria: 'Read my promises one by one',
      promiseLabel: 'Promise',
      tapToReveal: 'Tap to Reveal',
      sealedText: 'Every Promise Sealed With Love',
      foreverBtn: 'Forever Together ❤️',
      foreverAria: 'Reveal forever together message',
      foreverMessage:
        'No matter where life takes us, I hope we keep walking together. You will always have a special place in my heart. ❤️',
      items: [
        'I promise to always respect you and your feelings.',
        'I promise to support your dreams and goals.',
        'I promise to make you smile, even on difficult days.',
        'I promise to listen to you and understand you.',
        'I promise to stand beside you through every challenge.',
        'I promise to keep choosing you, today and every day.',
      ],
    },
    beautyOfYou: {
      badge: 'Dedicated To You',
      heading: 'The Beauty of You ❤️',
      subtitle:
        'Every picture tells a story, but every picture of you reminds me how lucky I am to have you in my life.',
      exploreBtn: 'Explore Our Story ❤️',
      exploreAria: 'Explore our love story milestones',
      viewChapter: 'View Chapter',
      closeAria: 'Close chapter details',
      placeholder: 'Memory Placeholder',
      closing:
        'Out of all the beautiful things in this world, you are still my favorite. I hope you always see yourself through my eyes, because to me, you are truly special. ❤️',
      items: [
        {
          title: 'Your Beautiful Smile',
          tag: 'Always Radiant',
          description:
            'Your smile is one of my favorite things in this world. Every time I see you smile, my heart feels happier. I hope you never stop smiling, because your smile makes everything around you brighter.',
        },
        {
          title: 'Your Beautiful Eyes',
          tag: 'Pure Magic',
          description:
            'Your eyes are so beautiful. Whenever I look into them, I feel something special that words cannot explain. I could look into your eyes a thousand times and still never get tired of them.',
        },
        {
          title: 'Your Kind Heart',
          tag: 'Gentle Soul',
          description:
            'Your beauty is not only on the outside. You have such a kind and gentle heart. The way you care, the way you treat others, and the little things you do make you even more beautiful to me.',
        },
        {
          title: 'Your Sweet Personality',
          tag: 'One of a Kind',
          description:
            'I love the little things that make you who you are. Your laugh, your voice, your expressions, and the way you make ordinary moments feel special. You are truly one of a kind.',
        },
        {
          title: 'My Favorite Person',
          tag: 'Forever Loved',
          description:
            "You don't have to be perfect to be beautiful to me. I love you for who you are. Your smile, your eyes, your kindness, and every little part of you make you someone I never want to lose.",
        },
      ],
    },
    herPortrait: {
      badge: 'The Prettiest Gift',
      heading: 'My Beautiful Girl ❤️',
      subtitle: 'Every time I look at you, I find another reason to smile.',
      imgAlt: 'My Beautiful Girl',
      missingTitle: 'My Love',
      missingHint1: 'Add your photo at',
      line1: 'Your smile is my favorite view.',
      line2: 'You are the most beautiful part of my world.',
    },
    gallery: {
      badge: 'Captured Moments',
      heading: 'Our Beautiful Memories ❤️',
      subtitle:
        'Every picture tells a story, and every story reminds me how lucky I am to have you.',
      missing: 'Image unavailable',
      closeAria: 'Close lightbox',
      prevAria: 'Previous memory',
      nextAria: 'Next memory',
      items: [
        { title: 'Golden Hour Smile', caption: 'The warm smile that turns every moment into pure magic.' },
        { title: 'Proud & Radiant', caption: 'Shining brighter than every light in the grand hall.' },
        { title: 'Flowers & Dreams', caption: 'Holding white roses and a future full of promise.' },
        { title: 'Sweetest Celebration', caption: 'That shy little smile I never get tired of seeing.' },
        { title: 'A Quiet Smile', caption: 'Even in a crowded room, my eyes always find you.' },
        { title: 'Afternoon Breeze', caption: 'Peaceful greenery and the calmest kind of happiness.' },
        { title: 'Grace in the Garden', caption: 'A blossom in your hair and sunlight on your shoulders.' },
        { title: 'Warmest Keepsake', caption: 'Framed in memory forever — my favorite portrait of you.' },
        { title: 'Looking Ahead', caption: 'Walking beside you into every season still to come.' },
      ],
    },
    slideshow: {
      badge: 'Cinematic Memories',
      heading: 'Romantic Slideshow ❤️',
      playing: 'Playing',
      paused: 'Paused',
      prevBtn: 'Previous',
      nextBtn: 'Next',
      playBtn: 'Play',
      pauseBtn: 'Pause',
      prevAria: 'Previous photo',
      nextAria: 'Next photo',
      missing: 'Photo unavailable',
      goTo: 'Go to photo',
      captions: [
        'Your smile makes my world brighter. ❤️',
        'Every moment with you is special.',
        'You are my favorite person.',
        'My happiest memories are with you.',
        'Every picture reminds me how much I love you.',
        'You make ordinary days feel magical.',
        'I choose you, today and always.',
        'You are my beautiful forever.',
        'My favorite place is beside you.',
      ],
    },
    finalSurprise: {
      heading: 'Forever & Always ❤️',
      line1: 'You are my favorite person, my happiness, and my greatest Christmas gift.',
      line2: 'In a world full of people, my heart chooses you.',
      line3: 'Today, tomorrow, and always.',
      merry: 'Merry Christmas, My Love! 🎄❤️',
      btn: 'Send You More Love ❤️',
      reveal: 'I LOVE YOU FOREVER ❤️',
    },
    musicPlayer: {
      aria: 'Christmas music player',
      titleChime: 'Christmas Music Box',
      titleSong: 'Our Christmas Song',
      playing: 'Now playing with love',
      idle: 'Tap play for Christmas music',
      chimeFallback: 'Add public/music/christmas.mp3 · playing gentle chimes',
      audioUnavailable: 'Audio unavailable on this device',
      progressAria: 'Music progress',
      muteAria: 'Mute music',
      unmuteAria: 'Unmute music',
      playAria: 'Play music',
      pauseAria: 'Pause music',
    },
    floatingPhotoAlt: 'Romantic memory',
  },

  km: {
    pageTitle: 'រីករាយថ្ងៃបុណ្យណូអែល អូនសម្លាញ់ ❤️',
    welcome: {
      badge: 'ការភ្ញាក់ផ្អើលដ៏រ៉ូមែនទិកសម្រាប់ថ្ងៃណូអែល',
      greetingPrefix: 'រីករាយថ្ងៃបុណ្យណូអែល,',
      name: 'Seng Kimchou',
      subtitle: 'បងបានរៀបចំអ្វីពិសេសសម្រាប់តែអូនម្នាក់ប៉ុណ្ណោះ...',
      smallText: 'កាដូតូចមួយផ្ញើចេញពីបេះដូងបងទៅកាន់បេះដូងអូន។',
      cta: 'បើកការភ្ញាក់ផ្អើលរបស់អូន 🎁',
      tapGift: 'ចុចដើម្បីបើក',
      giftAria: 'បើកកាដូភ្ញាក់ផ្អើលរបស់អូន',
    },
    modal: {
      closeAria: 'បិទផ្ទាំង',
      title: '🎄✨ ការភ្ញាក់ផ្អើលតូចមួយសម្រាប់អូន ✨🎄',
      line1: 'មនុស្សពិសេសម្នាក់បានរៀបចំអ្វីមួយសម្រាប់អូន។',
      line2: 'តើអូនត្រៀមខ្លួនបើកកាដូណូអែលរបស់អូនហើយឬនៅ អូនសម្លាញ់?',
      yesBtn: '❤️ បាទ/ចាស បើកវាទៅ!',
      laterBtn: '💌 ចាំពេលក្រោយ',
    },
    giftBox: {
      eyebrow: 'ពិសេសសម្រាប់តែអូន',
      titleOpenedPre: 'កាដូរបស់អូនត្រូវបាន',
      titleOpenedHighlight: 'បើកហើយ',
      titleClosedPre: 'ចុចបើក',
      titleClosedHighlight: 'កាដូណូអែលរបស់អូន',
      descOpened: 'ពន្លឺពណ៌មាស បេះដូងអណ្តែត និងសំបុត្រស្នេហ៍ចេញពីជម្រៅបេះដូងបង។',
      descClosed: 'សូមចុចលើប្រអប់ពណ៌ក្រហមខាងក្រោម ដើម្បីស្រាយខ្សែបូមាស និងមើលអ្វីដែលនៅខាងក្នុង។',
      openBtn: 'បើកប្រអប់កាដូ',
      readLetter: 'អានសំបុត្រស្នេហ៍របស់អូន',
      ariaOpened: 'ប្រអប់កាដូបានបើកហើយ',
      ariaClosed: 'ចុចដើម្បីបើកប្រអប់កាដូណូអែល',
    },
    loveLetter: {
      eyebrow: 'ចេញពីបេះដូងបងទៅកាន់បេះដូងអូន',
      heading: 'ជូនចំពោះមនុស្សពិសេសរបស់បង ❤️',
      lines: [
        'អូនសម្លាញ់,',
        'បងមិនដឹងថាត្រូវពណ៌នាយ៉ាងណាទេថាអូនមានន័យប៉ុនណាសម្រាប់បង តែបងចង់ឱ្យអូនដឹងថា អូនគឺជាផ្នែកដ៏ស្រស់ស្អាតបំផុតមួយក្នុងជីវិតបង។',
        'ស្នាមញញឹមរបស់អូនធ្វើឱ្យថ្ងៃរបស់បងកាន់តែភ្លឺស្វាង។ សំឡេងរបស់អូនធ្វើឱ្យបេះដូងបងស្ងប់សុខ។ រាល់ពេលវេលាជាមួយអូន ក្លាយជាអនុស្សាវរីយ៍ដ៏ស្រស់ស្អាតដែលបងមិនចង់បំភ្លេចឡើយ។',
        'បុណ្យណូអែលឆ្នាំនេះ បងមិនត្រូវការកាដូដ៏ល្អឥតខ្ចោះណាទេ ព្រោះការមានអូនក្នុងជីវិត គឺជាកាដូដ៏អស្ចារ្យបំផុតដែលបងអាចសុំបានហើយ។',
        'ទោះជាមានថ្ងៃលំបាកក៏ដោយ បងសន្យាថានឹងនៅតែជ្រើសរើសអូន គាំទ្រអូន យល់ចិត្តអូន និងស្រឡាញ់អូនជានិច្ច។',
        'បងមិនសន្យាថារាល់ថ្ងៃនឹងល្អឥតខ្ចោះទេ តែបងសន្យាថាអារម្មណ៍របស់បងចំពោះអូនគឺជាការពិត។',
        'អរគុណដែលបានមកជាផ្នែកមួយក្នុងជីវិតបង។',
        'អូនគឺជាថ្ងៃនេះ ថ្ងៃស្អែក និងជារៀងរហូតដែលបងស្រឡាញ់បំផុត។',
      ],
      signature: 'បងស្រឡាញ់អូនខ្លាំងណាស់ ❤️',
      showAll: 'បង្ហាញសំបុត្រទាំងមូល',
      continueBtn: 'បន្តមើលអនុស្សាវរីយ៍របស់យើង ❤️',
    },
    lovePromise: {
      heading: 'ពាក្យសន្យារបស់បងចំពោះអូន ❤️',
      subtitle: 'ទាំងនេះមិនមែនគ្រាន់តែជាពាក្យសម្តីទេ តែជាពាក្យសន្យាចេញពីបេះដូងបង។',
      readBtn: 'អានពាក្យសន្យារបស់បង ❤️',
      readAria: 'អានពាក្យសន្យារបស់បងម្តងមួយៗ',
      promiseLabel: 'ពាក្យសន្យា',
      tapToReveal: 'ចុចដើម្បីមើល',
      sealedText: 'រាល់ពាក្យសន្យាសុទ្ធតែផ្សារភ្ជាប់ដោយក្តីស្រឡាញ់',
      foreverBtn: 'នៅជាមួយគ្នារហូត ❤️',
      foreverAria: 'បង្ហាញសារនៅជាមួយគ្នារហូត',
      foreverMessage:
        'មិនថាជីវិតនាំយើងទៅទីណាក៏ដោយ បងសង្ឃឹមថាយើងនឹងបន្តដើរជាមួយគ្នា។ អូននឹងមានកន្លែងពិសេសមួយក្នុងបេះដូងបងជានិច្ច។ ❤️',
      items: [
        'បងសន្យាថានឹងគោរពអូន និងអារម្មណ៍របស់អូនជានិច្ច។',
        'បងសន្យាថានឹងគាំទ្រក្តីស្រមៃ និងគោលដៅរបស់អូន។',
        'បងសន្យាថានឹងធ្វើឱ្យអូនញញឹម ទោះក្នុងថ្ងៃលំបាកក៏ដោយ។',
        'បងសន្យាថានឹងស្តាប់អូន និងយល់ពីអូន។',
        'បងសន្យាថានឹងឈរក្បែរអូនឆ្លងកាត់គ្រប់ឧបសគ្គ។',
        'បងសន្យាថានឹងនៅតែជ្រើសរើសអូន ថ្ងៃនេះ និងជារៀងរាល់ថ្ងៃ។',
      ],
    },
    beautyOfYou: {
      badge: 'ឧទ្ទិសជូនអូន',
      heading: 'សម្រស់របស់អូន ❤️',
      subtitle:
        'រូបថតនីមួយៗសុទ្ធតែមានរឿងរ៉ាវ តែរូបថតអូននីមួយៗរំលឹកបងថា បងសំណាងប៉ុនណាដែលមានអូនក្នុងជីវិត។',
      exploreBtn: 'មើលរឿងរ៉ាវរបស់យើង ❤️',
      exploreAria: 'មើលជំពូកសម្រស់របស់អូន',
      viewChapter: 'មើលលម្អិត',
      closeAria: 'បិទផ្ទាំងលម្អិត',
      placeholder: 'កន្លែងដាក់រូបថត',
      closing:
        'ក្នុងចំណោមអ្វីៗដ៏ស្រស់ស្អាតទាំងអស់លើលោកនេះ អូននៅតែជាមនុស្សដែលបងស្រឡាញ់បំផុត។ បងសង្ឃឹមថាអូនតែងមើលឃើញខ្លួនឯងតាមរយៈក្រសែភ្នែកបង ព្រោះសម្រាប់បង អូនពិតជាពិសេសណាស់។ ❤️',
      items: [
        {
          title: 'ស្នាមញញឹមដ៏ស្រស់ស្អាតរបស់អូន',
          tag: 'ភ្លឺស្វាងជានិច្ច',
          description:
            'ស្នាមញញឹមរបស់អូនគឺជាអ្វីមួយដែលបងចូលចិត្តបំផុតលើលោកនេះ។ រាល់ពេលបងឃើញអូនញញឹម បេះដូងបងកាន់តែរីករាយ។ បងសង្ឃឹមថាអូនមិនឈប់ញញឹមទេ ព្រោះស្នាមញញឹមអូនធ្វើឱ្យអ្វីៗជុំវិញខ្លួនកាន់តែភ្លឺស្វាង។',
        },
        {
          title: 'ក្រសែភ្នែកដ៏ស្រស់ស្អាតរបស់អូន',
          tag: 'មន្តស្នេហ៍ដ៏បរិសុទ្ធ',
          description:
            'ក្រសែភ្នែករបស់អូនពិតជាស្រស់ស្អាតណាស់។ រាល់ពេលបងសម្លឹងមើលភ្នែកអូន បងមានអារម្មណ៍ពិសេសមួយដែលពាក្យសម្តីមិនអាចពណ៌នាបាន។ បងអាចមើលភ្នែកអូនរាប់ពាន់ដង ហើយនៅតែមិនចេះធុញទ្រាន់ឡើយ។',
        },
        {
          title: 'បេះដូងដ៏ល្អបរិសុទ្ធរបស់អូន',
          tag: 'ចិត្តទន់ភ្លន់',
          description:
            'សម្រស់របស់អូនមិនមែនមានតែខាងក្រៅទេ អូនមានបេះដូងដ៏ល្អ និងទន់ភ្លន់ខ្លាំងណាស់។ របៀបដែលអូនយកចិត្តទុកដាក់ របៀបដែលអូនប្រព្រឹត្តចំពោះអ្នកដទៃ និងរឿងតូចៗដែលអូនធ្វើ ធ្វើឱ្យអូនកាន់តែស្រស់ស្អាតក្នុងក្រសែភ្នែកបង។',
        },
        {
          title: 'ចរិតដ៏ផ្អែមល្ហែមរបស់អូន',
          tag: 'ពិសេសគ្មានពីរ',
          description:
            'បងស្រឡាញ់រឿងតូចតាចទាំងអស់ដែលបង្កើតជារូបអូន។ សំណើចរបស់អូន សំឡេងរបស់អូន ទឹកមុខរបស់អូន និងរបៀបដែលអូនធ្វើឱ្យពេលវេលាធម្មតាក្លាយជាពិសេស។ អូនពិតជាពិសេសគ្មានអ្នកណាដូចឡើយ។',
        },
        {
          title: 'មនុស្សដែលបងស្រឡាញ់បំផុត',
          tag: 'ស្រឡាញ់ជារៀងរហូត',
          description:
            'អូនមិនចាំបាច់ល្អឥតខ្ចោះក៏ស្រស់ស្អាតសម្រាប់បងដែរ។ បងស្រឡាញ់អូនតាមបែបដែលអូនជាអូន។ ស្នាមញញឹម ក្រសែភ្នែក ក្តីមេត្តា និងគ្រប់ផ្នែកតូចៗរបស់អូន ធ្វើឱ្យអូនក្លាយជាមនុស្សដែលបងមិនចង់បាត់បង់ឡើយ។',
        },
      ],
    },
    herPortrait: {
      badge: 'កាដូដ៏ស្រស់ស្អាតបំផុត',
      heading: 'នារីដ៏ស្រស់ស្អាតរបស់បង ❤️',
      subtitle: 'រាល់ពេលបងសម្លឹងមើលអូន បងតែងរកឃើញហេតុផលមួយទៀតដើម្បីញញឹម។',
      imgAlt: 'នារីដ៏ស្រស់ស្អាតរបស់បង',
      missingTitle: 'អូនសម្លាញ់',
      missingHint1: 'សូមដាក់រូបថតអូននៅទីតាំង',
      line1: 'ស្នាមញញឹមរបស់អូនគឺជាទិដ្ឋភាពដែលបងចូលចិត្តបំផុត។',
      line2: 'អូនគឺជាផ្នែកដ៏ស្រស់ស្អាតបំផុតក្នុងពិភពលោករបស់បង។',
    },
    gallery: {
      badge: 'ពេលវេលាដែលបានរក្សាទុក',
      heading: 'អនុស្សាវរីយ៍ដ៏ស្រស់ស្អាតរបស់យើង ❤️',
      subtitle: 'រូបថតនីមួយៗសុទ្ធតែមានរឿងរ៉ាវ ហើយគ្រប់រឿងរ៉ាវរំលឹកបងថាបងសំណាងប៉ុនណាដែលមានអូន។',
      missing: 'មិនអាចបង្ហាញរូបភាពបានទេ',
      closeAria: 'បិទផ្ទាំងរូបភាព',
      prevAria: 'រូបថតមុន',
      nextAria: 'រូបថតបន្ទាប់',
      items: [
        { title: 'ស្នាមញញឹមពន្លឺមាស', caption: 'ស្នាមញញឹមដ៏កក់ក្តៅដែលប្រែក្លាយគ្រប់ពេលវេលាឱ្យក្លាយជាវេទមន្ត។' },
        { title: 'មោទនភាព និងភ្លឺស្វាង', caption: 'ចាំងពន្លឺស្រស់ស្អាតជាងភ្លើងទាំងអស់នៅក្នុងសាលធំ។' },
        { title: 'ផ្កា និងក្តីស្រមៃ', caption: 'កាន់ផ្កាកុលាបពណ៌ស និងអនាគតដែលពោរពេញដោយក្តីសង្ឃឹម។' },
        { title: 'ការអបអរដ៏ផ្អែមល្ហែម', caption: 'ស្នាមញញឹមអៀនខ្មាសតិចៗដែលបងមិនចេះធុញទ្រាន់នឹងមើលឡើយ។' },
        { title: 'ស្នាមញញឹមដ៏ស្ងប់ស្ងាត់', caption: 'ទោះនៅកណ្តាលហ្វូងមនុស្ស ក្រសែភ្នែកបងតែងរកឃើញអូនជានិច្ច។' },
        { title: 'ខ្យល់បក់ពេលរសៀល', caption: 'ធម្មជាតិបៃតងដ៏ស្ងប់សុខ និងសុភមង្គលដ៏ស្រទន់បំផុត។' },
        { title: 'សម្រស់ក្នុងសួនច្បារ', caption: 'ផ្កានៅលើសក់ និងពន្លឺថ្ងៃចាំងលើស្មារបស់អូន។' },
        { title: 'រូបថតអនុស្សាវរីយ៍កក់ក្តៅ', caption: 'រក្សាទុកក្នុងការចងចាំជារៀងរហូត — រូបថតអូនដែលបងចូលចិត្តបំផុត។' },
        { title: 'សម្លឹងទៅមុខជាមួយគ្នា', caption: 'ដើរក្បែរអូនឆ្លងកាត់គ្រប់រដូវកាលដែលនឹងមកដល់។' },
      ],
    },
    slideshow: {
      badge: 'អនុស្សាវរីយ៍បែបភាពយន្ត',
      heading: 'ស្លាយរូបថតរ៉ូមែនទិក ❤️',
      playing: 'កំពុងលេង',
      paused: 'បានផ្អាក',
      prevBtn: 'មុន',
      nextBtn: 'បន្ទាប់',
      playBtn: 'លេង',
      pauseBtn: 'ផ្អាក',
      prevAria: 'រូបថតមុន',
      nextAria: 'រូបថតបន្ទាប់',
      missing: 'មិនអាចបង្ហាញរូបថតបានទេ',
      goTo: 'ទៅកាន់រូបថតទី',
      captions: [
        'ស្នាមញញឹមរបស់អូនធ្វើឱ្យពិភពលោកបងកាន់តែភ្លឺស្វាង។ ❤️',
        'រាល់ពេលវេលាជាមួយអូនសុទ្ធតែពិសេស។',
        'អូនគឺជាមនុស្សដែលបងចូលចិត្តបំផុត។',
        'អនុស្សាវរីយ៍ដ៏មានសុភមង្គលបំផុតរបស់បង គឺពេលនៅជាមួយអូន។',
        'រាល់រូបថតរំលឹកបងថា បងស្រឡាញ់អូនប៉ុនណា។',
        'អូនធ្វើឱ្យថ្ងៃធម្មតាក្លាយជាថ្ងៃដ៏អស្ចារ្យ។',
        'បងជ្រើសរើសអូន ថ្ងៃនេះ និងជារៀងរហូត។',
        'អូនគឺជារៀងរហូតដ៏ស្រស់ស្អាតរបស់បង។',
        'កន្លែងដែលបងចូលចិត្តបំផុត គឺនៅក្បែរអូន។',
      ],
    },
    finalSurprise: {
      heading: 'រហូត និងជារៀងរហូត ❤️',
      line1: 'អូនគឺជាមនុស្សដែលបងស្រឡាញ់បំផុត សុភមង្គលរបស់បង និងជាកាដូណូអែលដ៏អស្ចារ្យបំផុត។',
      line2: 'នៅក្នុងពិភពលោកដែលពោរពេញដោយមនុស្ស បេះដូងបងជ្រើសរើសតែអូន។',
      line3: 'ថ្ងៃនេះ ថ្ងៃស្អែក និងជារៀងរហូត។',
      merry: 'រីករាយថ្ងៃបុណ្យណូអែល អូនសម្លាញ់! 🎄❤️',
      btn: 'ផ្ញើក្តីស្រឡាញ់បន្ថែមជូនអូន ❤️',
      reveal: 'បងស្រឡាញ់អូនជារៀងរហូត ❤️',
    },
    musicPlayer: {
      aria: 'កម្មវិធីចាក់ភ្លេងណូអែល',
      titleChime: 'ប្រអប់ភ្លេងណូអែល',
      titleSong: 'បទចម្រៀងណូអែលរបស់យើង',
      playing: 'កំពុងចាក់ដោយក្តីស្រឡាញ់',
      idle: 'ចុចដើម្បីស្តាប់ភ្លេងណូអែល',
      chimeFallback: 'ដាក់ public/music/christmas.mp3 · កំពុងចាក់សំឡេងកណ្តឹងស្រទន់',
      audioUnavailable: 'មិនអាចចាក់សំឡេងលើឧបករណ៍នេះបានទេ',
      progressAria: 'វឌ្ឍនភាពភ្លេង',
      muteAria: 'បិទសំឡេង',
      unmuteAria: 'បើកសំឡេង',
      playAria: 'ចាក់ភ្លេង',
      pauseAria: 'ផ្អាកភ្លេង',
    },
    floatingPhotoAlt: 'អនុស្សាវរីយ៍រ៉ូមែនទិក',
  },
}

const LanguageContext = createContext(null)

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'km' ? 'km' : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage access errors in restricted modes
    }
    document.documentElement.lang = lang
    document.title = TRANSLATIONS[lang].pageTitle
  }, [lang])

  const value = {
    lang,
    setLang,
    isKhmer: lang === 'km',
    t: TRANSLATIONS[lang],
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

// oxlint-disable-next-line react/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
