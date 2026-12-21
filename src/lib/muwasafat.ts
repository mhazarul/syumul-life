/**
 * The 10 Muwasafat Tarbiyah and the plan library behind the assessment.
 *
 * Each muwasafat has, for every field (individual, family, community):
 * - two self-reflection statements rated 1–5 in the assessment
 * - a 3-year goal template: yearly achievements, two projects with tasks,
 *   and the monthly / weekly / daily rhythm that carries the goal.
 *
 * This is the single source of plan content. A later milestone can move it
 * into the database and let a shura or naqib adapt it to local context.
 */

export type Scope = 'individual' | 'family' | 'community'

export type MuwasafatId =
  | 'aqidah'
  | 'ibadah'
  | 'akhlak'
  | 'kasb'
  | 'fikri'
  | 'jismi'
  | 'mujahadah'
  | 'nizam'
  | 'waqt'
  | 'nafi'

export interface GoalTemplate {
  questions: [string, string]
  goal: string
  years: [string, string, string]
  projects: [ProjectTemplate, ProjectTemplate]
  /** Monthly achievement for year 1, year 2 and year 3 */
  monthly: [string, string, string]
  weekly: string[]
  daily: string[]
}

interface ProjectTemplate {
  title: string
  tasks: [string, string, string]
}

export interface Muwasafat {
  id: MuwasafatId
  number: number
  name: string
  arabic: string
  meaning: string
  malay: string
  why: string
  templates: Record<Scope, GoalTemplate>
}

export const SCOPES: Record<
  Scope,
  {
    label: string
    malay: string
    subject: string
    example: string
    blurb: string
  }
> = {
  individual: {
    label: 'Individual',
    malay: 'Individu',
    subject: 'I',
    example: 'e.g. Aisyah Kamaruddin',
    blurb:
      'Manage yourself: worship, knowledge, health, time and the trusts you carry.',
  },
  family: {
    label: 'Family',
    malay: 'Keluarga',
    subject: 'We',
    example: 'e.g. Keluarga Haji Rahman',
    blurb:
      'Build a home that nurtures iman, mercy, learning and shared responsibility.',
  },
  community: {
    label: 'Community',
    malay: 'Masyarakat',
    subject: 'Our community',
    example: 'e.g. Surau Taman Seri Murni',
    blurb:
      'Grow an ecosystem with leadership, welfare, knowledge and collective action.',
  },
}

export const RATING_LABELS = [
  'Not yet',
  'Starting',
  'Sometimes',
  'Mostly',
  'Consistently',
] as const

export const LEVEL_LABELS = [
  'Beginning',
  'Developing',
  'Growing',
  'Established',
  'Exemplary',
] as const

export const MUWASAFAT: Muwasafat[] = [
  {
    id: 'aqidah',
    number: 1,
    name: 'Salimul Aqidah',
    arabic: 'سليم العقيدة',
    meaning: 'Sound creed',
    malay: 'Aqidah sejahtera',
    why: 'Aqidah is the foundation every other quality stands on.',
    templates: {
      individual: {
        questions: [
          'I can explain the six pillars of iman and what they mean for my daily choices.',
          'My trust in Allah (tawakkul) stays steady when I face hardship or uncertainty.',
        ],
        goal: 'Build a sound, confident understanding of aqidah that shapes daily decisions',
        years: [
          'Complete a structured study of the six pillars of iman with a qualified teacher',
          "Study the meanings of Asma' ul-Husna and connect each to personal practice",
          'Teach the fundamentals of aqidah to a family member or study circle',
        ],
        projects: [
          {
            title: 'Foundations of iman study',
            tasks: [
              'Find a qualified teacher or recognised course',
              'Complete the first module on tawhid',
              'Write a one-page reflection on each pillar',
            ],
          },
          {
            title: "Asma' ul-Husna journal",
            tasks: [
              'Choose a reliable reference text',
              "Reflect on two of Allah's names each month",
              'Share three reflections in a family or circle session',
            ],
          },
        ],
        monthly: [
          'Finish one aqidah lesson and summarise it in your own words',
          "Journal on two of Allah's names and how they changed a decision",
          'Lead one short aqidah discussion',
        ],
        weekly: [
          'Attend or listen to one aqidah class',
          'Muhasabah: where did I rely on other than Allah this week?',
        ],
        daily: [
          'Morning and evening adhkar',
          'Reflect on one ayah about tawhid',
        ],
      },
      family: {
        questions: [
          'Our children know who Allah is and the basics of iman suited to their age.',
          "We talk about Allah's decree and trust in Him openly at home, especially in hard moments.",
        ],
        goal: 'Make tawhid the shared language of our home',
        years: [
          'Every family member learns the six pillars of iman at their own level',
          'A weekly family iman circle runs without reminders',
          'Children explain core beliefs in their own words and handle common doubts',
        ],
        projects: [
          {
            title: 'Weekly family iman circle',
            tasks: [
              'Agree a fixed day and time',
              'Prepare a 12-week topic list',
              'Rotate who presents each week',
            ],
          },
          {
            title: 'Age-appropriate aqidah library',
            tasks: [
              "Select books for each child's age",
              'Set up a reading corner',
              'Read one story together each week',
            ],
          },
        ],
        monthly: [
          'Complete four family circles on one theme',
          'Each child presents one belief they learned',
          'Children answer a common question about faith with confidence',
        ],
        weekly: [
          'Hold the family iman circle',
          'Share one story of the Prophets at dinner',
        ],
        daily: [
          'Recite morning adhkar together',
          'Say bismillah aloud before meals and leaving home',
        ],
      },
      community: {
        questions: [
          'Our community has regular, reliable classes on the fundamentals of iman.',
          'People here know where to turn when they have doubts or questions about faith.',
        ],
        goal: 'Give every member access to sound, accessible aqidah education',
        years: [
          'Launch a recurring foundations class with a qualified teacher',
          'Train a team of facilitators to run small study groups',
          'Run a lasting aqidah programme for youth, adults and new Muslims',
        ],
        projects: [
          {
            title: 'Foundations class series',
            tasks: [
              'Secure a qualified teacher and venue',
              'Publish a 10-session syllabus',
              'Track attendance and feedback',
            ],
          },
          {
            title: 'Questions and doubts desk',
            tasks: [
              'Recruit two trained volunteers',
              'Collect frequently asked questions',
              'Hold a monthly open Q&A session',
            ],
          },
        ],
        monthly: [
          'Run four classes and gather feedback',
          'Facilitators lead two small groups',
          'Review the programme with the shura committee',
        ],
        weekly: [
          'Hold the weekly class',
          'Agree the next topic with facilitators',
        ],
        daily: [
          "Reply to members' questions within a day",
          "Personal adhkar and du'a for the community",
        ],
      },
    },
  },
  {
    id: 'ibadah',
    number: 2,
    name: 'Sahihul Ibadah',
    arabic: 'صحيح العبادة',
    meaning: 'Correct worship',
    malay: 'Ibadah yang benar',
    why: 'Worship done right is the living link between the servant and Allah.',
    templates: {
      individual: {
        questions: [
          'I pray the five daily prayers on time and understand their rulings.',
          'My worship follows the Sunnah, and I learn the fiqh of what I practise.',
        ],
        goal: 'Establish worship that is correct, consistent and heartfelt',
        years: [
          'Pray all five prayers on time and learn the fiqh of taharah and solah',
          'Add regular sunnah prayers and improve recitation with tajwid',
          'Keep weekly qiyamullail and complete a khatam with understanding',
        ],
        projects: [
          {
            title: 'Fiqh of solah course',
            tasks: [
              'Enrol in a fiqh class',
              'Review wudhu and solah rulings with a teacher',
              'Correct three common mistakes in your prayer',
            ],
          },
          {
            title: 'Tajwid improvement',
            tasks: [
              'Have your recitation assessed by a teacher',
              'Practise two tajwid rules each month',
              'Recite one surah fully to your teacher',
            ],
          },
        ],
        monthly: [
          'Every fardhu prayer on time this month',
          'Learn one tajwid rule and complete one juz',
          'Keep your khatam pace and four nights of qiyam',
        ],
        weekly: [
          'Attend one fiqh or tajwid class',
          'Fast on Monday or Thursday',
        ],
        daily: ['Five prayers on time', 'Recite at least one page of Quran'],
      },
      family: {
        questions: [
          'We pray together in congregation at home at least once a day.',
          'Our children are learning to pray correctly at the age they should.',
        ],
        goal: 'Make congregational prayer and Quran the rhythm of family life',
        years: [
          'Pray Maghrib or Isya in congregation at home every day',
          'Every child prays independently and correctly for their age',
          'The family completes a Quran khatam together each year',
        ],
        projects: [
          {
            title: 'Home musolla',
            tasks: [
              'Set up a clean prayer corner',
              'Make a prayer chart for the children',
              'Give the adhan to a different child each week',
            ],
          },
          {
            title: 'Family khatam',
            tasks: [
              'Divide the juz among family members',
              'Hold a weekly recitation check',
              "Celebrate completion with a family du'a",
            ],
          },
        ],
        monthly: [
          'Hold 25 congregational prayers at home',
          'Each child shows one improvement in their prayer',
          'Complete 2.5 juz together toward the yearly khatam',
        ],
        weekly: [
          'Family Quran recitation session',
          "Review each child's prayer chart, kindly",
        ],
        daily: [
          'One congregational prayer at home',
          "Update the children's prayer chart",
        ],
      },
      community: {
        questions: [
          'Our surau or masjid has congregational prayer at most prayer times.',
          'People in our area can easily learn the fiqh of worship and Quran recitation.',
        ],
        goal: 'A masjid alive with worship and learning',
        years: [
          'Steady congregation at Subuh, Maghrib and Isya',
          'A weekly Quran and fiqh programme for adults and children',
          'A Ramadan and qiyam programme run by trained volunteers',
        ],
        projects: [
          {
            title: 'Subuh congregation drive',
            tasks: [
              'Map households within walking distance',
              'Organise a Subuh-and-breakfast gathering',
              'Track congregation numbers monthly',
            ],
          },
          {
            title: 'Quran literacy classes',
            tasks: [
              'Recruit qualified teachers',
              "Open adult and children's classes",
              'Hold an end-of-term recitation day',
            ],
          },
        ],
        monthly: [
          'Grow the Subuh congregation by five regulars',
          'Run four Quran classes for each group',
          'Plan the next Ramadan programme with volunteers',
        ],
        weekly: [
          'Weekly Quran class',
          'Personally invite two neighbours to congregation',
        ],
        daily: [
          'Open the surau for every prayer',
          'Pray in congregation yourself',
        ],
      },
    },
  },
  {
    id: 'akhlak',
    number: 3,
    name: 'Matinul Khuluq',
    arabic: 'متين الخلق',
    meaning: 'Firm character',
    malay: 'Akhlak mantap',
    why: 'Nothing is heavier on the scale on the Day of Judgement than good character.',
    templates: {
      individual: {
        questions: [
          'I control my anger and speak kindly even when provoked.',
          'I keep my promises and fulfil my trusts (amanah) reliably.',
        ],
        goal: 'Live the character of the Prophet ﷺ in speech, trust and conduct',
        years: [
          'Name three character weaknesses and replace each with a practised virtue',
          'Be known for honesty and keeping promises at home and at work',
          'Mentor someone younger in adab and character',
        ],
        projects: [
          {
            title: 'Character audit',
            tasks: [
              'Ask three trusted people for honest feedback',
              'Choose one weakness to work on each quarter',
              'Study the hadith on that trait',
            ],
          },
          {
            title: 'Sirah study',
            tasks: [
              'Read a reliable sirah book',
              'Note one character lesson per chapter',
              'Apply one lesson each week and journal it',
            ],
          },
        ],
        monthly: [
          'Practise one chosen virtue with a daily check',
          'Keep every promise made this month',
          'Hold two mentoring conversations',
        ],
        weekly: [
          'Muhasabah: review your speech and conduct',
          'Do one act of kindness in secret',
        ],
        daily: [
          'Guard the tongue: no backbiting',
          'Smile and give salam first',
        ],
      },
      family: {
        questions: [
          'We speak to each other respectfully, without shouting or harsh words.',
          'Disagreements at home are resolved with patience, fairness and forgiveness.',
        ],
        goal: 'A home where adab, mercy and respect are the norm',
        years: [
          'Agree and display a family adab charter',
          'Parents model calm conflict resolution and shouting becomes rare',
          'Children show adab with elders, guests and neighbours unprompted',
        ],
        projects: [
          {
            title: 'Family adab charter',
            tasks: [
              'Discuss five shared values together',
              'Write and decorate the charter',
              'Review it at the monthly family meeting',
            ],
          },
          {
            title: 'Honouring parents and elders',
            tasks: [
              'Visit grandparents or elders regularly',
              'Children prepare a gift or letter',
              'Learn the adab of visiting',
            ],
          },
        ],
        monthly: [
          'Live one charter value as the family theme',
          'Hold one appreciation and reconciliation session',
          'Children host a guest with full adab',
        ],
        weekly: [
          'Appreciation circle: each person thanks another',
          'Visit or call the grandparents',
        ],
        daily: [
          'Greet each other with salam',
          'Apologise and forgive before sleeping',
        ],
      },
      community: {
        questions: [
          "Neighbours here look after each other and respect each other's rights.",
          'Disputes in our community are settled through good counsel and fairness.',
        ],
        goal: 'A neighbourhood known for trust, courtesy and care',
        years: [
          'Map neighbours and start regular neighbourly gatherings',
          'Set up a mediation team for local disputes',
          'Run a yearly character programme for youth',
        ],
        projects: [
          {
            title: 'Neighbour connect',
            tasks: [
              'List the households in the area',
              'Hold a neighbourhood gathering',
              'Create a contact list for emergencies',
            ],
          },
          {
            title: 'Youth adab programme',
            tasks: [
              'Design a six-week syllabus',
              'Recruit mentors',
              'Run a community service day',
            ],
          },
        ],
        monthly: [
          'Visit ten households',
          'Mediation team reviews open cases',
          'Run two youth mentoring sessions',
        ],
        weekly: [
          'Check on an elderly or isolated neighbour',
          'Coordinate with the welfare team',
        ],
        daily: [
          'Greet neighbours with salam',
          'Guard your words in community groups and chats',
        ],
      },
    },
  },
  {
    id: 'kasb',
    number: 4,
    name: "Qadirun 'alal Kasbi",
    arabic: 'قادر على الكسب',
    meaning: 'Self-reliant',
    malay: 'Mampu berdikari',
    why: 'The upper hand that gives is better than the lower hand that receives.',
    templates: {
      individual: {
        questions: [
          'I earn a halal income that covers my needs, free from riba.',
          'I have a budget, an emergency fund and skills that keep me employable.',
        ],
        goal: 'Reach financial independence through halal, skilled and blessed earning',
        years: [
          'Keep a monthly budget and build a three-month emergency fund',
          'Gain one certified skill that raises your income',
          'Clear riba-based debt and give sadaqah steadily from a growing income',
        ],
        projects: [
          {
            title: 'Personal budget',
            tasks: [
              'Track all spending for 30 days',
              'Set budget categories, including sadaqah',
              'Open a dedicated emergency savings account',
            ],
          },
          {
            title: 'Skills upgrade',
            tasks: [
              'Choose a skill with real market demand',
              'Enrol in a recognised course',
              'Complete a portfolio project',
            ],
          },
        ],
        monthly: [
          'Save 10% of income toward the emergency fund',
          'Complete one course module',
          'Review the debt plan and zakat calculation',
        ],
        weekly: [
          'Review spending against the budget',
          'Two hours of skill practice',
        ],
        daily: ['Record every expense', "Morning du'a for halal rizq"],
      },
      family: {
        questions: [
          'Our family manages money together with a clear, halal budget.',
          'Our children are learning responsibility, work and the value of money.',
        ],
        goal: 'A financially stable family that earns halal and spends with wisdom',
        years: [
          'A shared family budget and savings plan',
          'A small family enterprise or side income',
          'Children manage their own savings and give sadaqah from them',
        ],
        projects: [
          {
            title: 'Family finance meeting',
            tasks: [
              'Agree monthly priorities',
              'Set a zakat and sadaqah line',
              'Plan for education and Hajj savings',
            ],
          },
          {
            title: "Children's money skills",
            tasks: [
              'Give each child a savings jar',
              'Teach the difference between needs and wants',
              'Let children earn through small home tasks',
            ],
          },
        ],
        monthly: [
          'Hold the family finance meeting',
          'The family enterprise makes sales',
          'Children report their savings and sadaqah',
        ],
        weekly: [
          'Review the family spending list',
          'Children complete their responsibility chores',
        ],
        daily: [
          'Record household spending',
          'Avoid waste of electricity, food and water',
        ],
      },
      community: {
        questions: [
          'Members in need can find job support, training or interest-free help here.',
          'Our community supports local halal businesses and entrepreneurs.',
        ],
        goal: 'An economically empowered community where no member is left behind',
        years: [
          'A skills and job-matching network',
          'An interest-free (qard hasan) assistance fund',
          'A local halal business network with mentoring',
        ],
        projects: [
          {
            title: 'Skills and jobs network',
            tasks: [
              "Survey members' skills and needs",
              'Partner with two training providers',
              'Hold a job-matching day',
            ],
          },
          {
            title: 'Qard hasan fund',
            tasks: [
              'Draft fund rules with shura approval',
              'Appoint trustworthy administrators',
              'Disburse and track the first cases',
            ],
          },
        ],
        monthly: [
          'Match three members with work or training',
          'Review fund applications transparently',
          'Run one business mentoring session',
        ],
        weekly: [
          'Update the jobs and skills board',
          'Follow up with members who were helped',
        ],
        daily: [
          'Share opportunities in community channels',
          'Support a local halal business',
        ],
      },
    },
  },
  {
    id: 'fikri',
    number: 5,
    name: 'Mutsaqqaful Fikri',
    arabic: 'مثقف الفكر',
    meaning: 'Cultured mind',
    malay: 'Berpengetahuan',
    why: 'Seeking knowledge is an obligation upon every Muslim.',
    templates: {
      individual: {
        questions: [
          'I read beneficial books regularly, both religious and general.',
          'I can think critically about current issues from an Islamic perspective.',
        ],
        goal: 'Become a well-read Muslim who thinks clearly and acts with knowledge',
        years: [
          'Read 12 books a year across Islamic and general fields',
          'Complete a structured course in tafsir or Islamic thought',
          'Write and share a reflection or short article each month',
        ],
        projects: [
          {
            title: 'Annual reading list',
            tasks: [
              "Choose 12 books with a mentor's advice",
              'Join or start a book circle',
              'Write a short summary after each book',
            ],
          },
          {
            title: 'Tafsir study',
            tasks: [
              'Select a reliable tafsir',
              'Study one surah in depth each term',
              'Present a summary to your circle',
            ],
          },
        ],
        monthly: [
          'Finish one book and write a summary',
          'Complete four tafsir lessons',
          'Publish one reflection or article',
        ],
        weekly: ['Attend a study circle', 'Read for three hours in total'],
        daily: ['Read 20 pages', 'Note one new idea or term you learned'],
      },
      family: {
        questions: [
          'Our home has a reading culture and books the children enjoy.',
          'We discuss news and ideas together and relate them to Islam.',
        ],
        goal: 'A family that loves learning and thinks together',
        years: [
          'A home library and a daily family reading time',
          'A weekly family discussion on an idea or current issue',
          'Each child completes a personal learning project every year',
        ],
        projects: [
          {
            title: 'Home library',
            tasks: [
              'Audit the books at home',
              'Add books for each age group',
              'Create a reading log for each person',
            ],
          },
          {
            title: 'Family learning night',
            tasks: [
              'Pick a weekly theme',
              'Prepare questions for discussion',
              'Children present what they learned',
            ],
          },
        ],
        monthly: [
          'Each member finishes one book',
          'Hold four learning nights',
          'Children present progress on their learning projects',
        ],
        weekly: [
          'Family learning night',
          'Visit a library, museum or class together',
        ],
        daily: [
          'Family reading time: 20 minutes',
          'Limit entertainment screens',
        ],
      },
      community: {
        questions: [
          'Our community runs regular talks, classes or study circles on varied topics.',
          'Young people here have mentors and spaces to grow intellectually.',
        ],
        goal: 'A learning community where knowledge is shared freely',
        years: [
          'A monthly public talk series',
          'A community library or resource corner',
          'A youth study and mentoring programme',
        ],
        projects: [
          {
            title: 'Monthly talk series',
            tasks: [
              'Plan 12 topics for the year',
              'Invite qualified speakers',
              'Record and share summaries',
            ],
          },
          {
            title: 'Community library',
            tasks: [
              'Collect book donations',
              'Set up a borrowing system',
              'Appoint volunteer librarians',
            ],
          },
        ],
        monthly: [
          'Host one public talk',
          'Lend 30 books',
          'Youth groups complete one study module',
        ],
        weekly: ['Open the library corner', 'Mentors meet their youth groups'],
        daily: [
          'Share a beneficial reading in community channels',
          'Personal reading time',
        ],
      },
    },
  },
  {
    id: 'jismi',
    number: 6,
    name: 'Qawiyyul Jismi',
    arabic: 'قوي الجسم',
    meaning: 'Strong body',
    malay: 'Tubuh yang kuat',
    why: 'The strong believer is better and more beloved to Allah than the weak believer.',
    templates: {
      individual: {
        questions: [
          'I exercise at least three times a week.',
          'I eat moderately, sleep well and look after my health.',
        ],
        goal: 'Build a strong, healthy body as an amanah from Allah',
        years: [
          'Exercise three times a week and complete a health screening',
          'Reach a healthy weight and run 5 km comfortably',
          'Learn a sunnah sport such as swimming, archery or riding',
        ],
        projects: [
          {
            title: 'Fitness foundations',
            tasks: [
              'Get a health screening',
              'Choose a training plan',
              'Find a workout partner',
            ],
          },
          {
            title: 'Sunnah eating',
            tasks: [
              'Learn the adab of eating',
              'Reduce sugar and processed food',
              'Practise eating to one third',
            ],
          },
        ],
        monthly: [
          'Complete 12 workouts',
          'Run 5 km at least once',
          'Practise the chosen sunnah sport four times',
        ],
        weekly: ['Three exercise sessions', 'Plan healthy meals for the week'],
        daily: ['Sleep early after Isya', 'Walk 7,000 steps'],
      },
      family: {
        questions: [
          'Our family is active together through sport or outdoor time.',
          'Our meals at home are balanced and we avoid waste and excess.',
        ],
        goal: 'An active family with healthy habits that last',
        years: [
          'A weekly family physical activity',
          'A healthy home menu and agreed screen limits',
          'Every child learns to swim and one other sunnah sport',
        ],
        projects: [
          {
            title: 'Family active day',
            tasks: [
              'Choose a weekly outdoor activity',
              'Prepare simple equipment',
              'Track family participation',
            ],
          },
          {
            title: 'Healthy kitchen',
            tasks: [
              'Plan a weekly menu together',
              'Cook one meal together each week',
              'Replace sugary drinks with water',
            ],
          },
        ],
        monthly: [
          'Four family active days',
          'Cook four meals together',
          'Children attend four swimming lessons',
        ],
        weekly: ['Family active day', 'Cook a meal together'],
        daily: [
          'Family breakfast together',
          'Screens off an hour before sleep',
        ],
      },
      community: {
        questions: [
          'Our community has regular sports or fitness activities for all ages.',
          'People here have access to health awareness and screenings.',
        ],
        goal: 'A healthy, active community',
        years: [
          'A weekly community sports session',
          'Health screening and awareness days',
          'A youth sports club with trained coaches',
        ],
        projects: [
          {
            title: 'Weekly sports session',
            tasks: [
              'Book a field or hall',
              'Recruit volunteer coaches',
              'Run separate sessions for men, women and youth',
            ],
          },
          {
            title: 'Community health day',
            tasks: [
              'Partner with a local clinic',
              'Promote it to every household',
              'Follow up screening results with referrals',
            ],
          },
        ],
        monthly: [
          'Run four sports sessions',
          'Host one health talk',
          'The youth club plays one friendly match',
        ],
        weekly: ['Community sports session', 'Coordinate the coaches'],
        daily: [
          'Promote active living in community channels',
          'Personal exercise',
        ],
      },
    },
  },
  {
    id: 'mujahadah',
    number: 7,
    name: 'Mujahidun Linafsihi',
    arabic: 'مجاهد لنفسه',
    meaning: 'Strives against the self',
    malay: 'Melawan hawa nafsu',
    why: 'The true mujahid is the one who strives against their own self for the sake of Allah.',
    templates: {
      individual: {
        questions: [
          'I can hold back from habits I know are harmful, even when tempted.',
          'I regularly do muhasabah and repent when I fall short.',
        ],
        goal: 'Master the self through steady mujahadah and muhasabah',
        years: [
          'Cut one harmful habit and replace it with a good one',
          'Fast sunnah fasts regularly and guard the eyes and tongue online',
          'Hold steady through trials with patience and help others do the same',
        ],
        projects: [
          {
            title: 'Habit replacement',
            tasks: [
              'Name the habit and its triggers',
              'Design a replacement routine',
              'Find an accountability partner',
            ],
          },
          {
            title: 'Digital discipline',
            tasks: [
              'Audit your screen time',
              'Remove harmful apps and feeds',
              'Set fixed device-free hours',
            ],
          },
        ],
        monthly: [
          'A full month free of the chosen habit',
          'Fast the three white days (ayyamul bidh)',
          'Support someone through their own struggle',
        ],
        weekly: ['Weekly muhasabah journal', 'Fast Monday or Thursday'],
        daily: [
          'Istighfar 100 times',
          'A device-free hour after Subuh or after Isya',
        ],
      },
      family: {
        questions: [
          'We help each other leave bad habits without shame or harshness.',
          'Our family limits screens, entertainment and excess together.',
        ],
        goal: 'A family that strives together against excess and harm',
        years: [
          'Agreed family limits for screens and entertainment',
          'Regular family sunnah fasting days',
          'Children learn self-control and patience with wants',
        ],
        projects: [
          {
            title: 'Family digital plan',
            tasks: [
              'Agree device rules together',
              'Create a device parking spot',
              'Plan screen-free activities',
            ],
          },
          {
            title: 'Family fasting',
            tasks: [
              'Choose sunnah fasting days',
              'Prepare suhur together',
              "Reward children's effort, not only success",
            ],
          },
        ],
        monthly: [
          'Keep the device rules all month',
          'Fast together on ayyamul bidh',
          'Children reach a self-control goal they chose',
        ],
        weekly: ['Family muhasabah moment', 'One screen-free evening'],
        daily: ['Devices parked after Isya', "Family du'a for strength"],
      },
      community: {
        questions: [
          'Our community supports people struggling with addiction or harmful habits.',
          'Young people have positive alternatives to harmful activities here.',
        ],
        goal: 'A community that helps people rise from struggle with dignity',
        years: [
          'Volunteers trained in counselling and referral',
          'A confidential support circle',
          'Positive youth programmes as real alternatives',
        ],
        projects: [
          {
            title: 'Support circle',
            tasks: [
              'Partner with a professional counsellor',
              'Train volunteers in confidentiality',
              'Hold the first support circle',
            ],
          },
          {
            title: 'Youth alternatives',
            tasks: [
              'Ask young people what they enjoy',
              'Run weekend activities',
              'Pair youth with mentors',
            ],
          },
        ],
        monthly: [
          'Two support circle sessions',
          'Four youth activities',
          'Review referrals and outcomes privately',
        ],
        weekly: ['Youth activity', 'Volunteer check-in'],
        daily: ["Keep members' matters confidential", 'Personal muhasabah'],
      },
    },
  },
  {
    id: 'nizam',
    number: 8,
    name: "Munazhzham fi Syu'unihi",
    arabic: 'منظم في شؤونه',
    meaning: 'Organised in affairs',
    malay: 'Tersusun urusannya',
    why: 'Allah loves that when one of you does a task, they do it with itqan.',
    templates: {
      individual: {
        questions: [
          'I plan my week and my tasks instead of reacting to whatever comes.',
          'My important documents, finances and space are in order.',
        ],
        goal: 'Run my affairs with order, planning and itqan',
        years: [
          'A weekly planning routine kept without fail',
          'Documents and finances organised, with a written wasiyyah',
          'Lead a project at work or in the community with clear planning',
        ],
        projects: [
          {
            title: 'Weekly planning system',
            tasks: [
              'Choose a planner or app',
              'Block a weekly planning slot',
              'Review goals every Sunday',
            ],
          },
          {
            title: 'Life admin',
            tasks: [
              'Organise important documents',
              'List assets and debts',
              'Draft a wasiyyah with a qualified person',
            ],
          },
        ],
        monthly: [
          'Four weekly reviews completed',
          'One life-admin area organised',
          'Monthly project report delivered on time',
        ],
        weekly: ['Weekly planning session', 'Declutter one space'],
        daily: [
          "Plan tomorrow's top three tasks",
          'Tidy your workspace before sleeping',
        ],
      },
      family: {
        questions: [
          'Our home runs on clear routines and shared responsibilities.',
          'We hold regular family meetings to plan together.',
        ],
        goal: 'A well-run home with shared roles and clear routines',
        years: [
          'A weekly family meeting and a shared calendar',
          'Every member has clear home responsibilities',
          'Family documents, wasiyyah and emergency plans in order',
        ],
        projects: [
          {
            title: 'Family meeting',
            tasks: [
              'Set a weekly time',
              'Create a simple agenda',
              'Rotate the chair among the children',
            ],
          },
          {
            title: 'Home roles chart',
            tasks: [
              'List all home tasks',
              'Assign roles by age',
              'Review and rotate monthly',
            ],
          },
        ],
        monthly: [
          'Four family meetings held',
          'Roles chart reviewed and rotated',
          'Family emergency plan practised',
        ],
        weekly: ['Family meeting', "Plan the week's meals and schedules"],
        daily: [
          'Everyone completes their home role',
          "Prepare tomorrow's needs the night before",
        ],
      },
      community: {
        questions: [
          'Our community organisation has clear roles, plans and meeting minutes.',
          'Programmes here run on time with clear accountability.',
        ],
        goal: 'A community organisation run with order, shura and accountability',
        years: [
          'A clear structure, defined roles and a yearly calendar',
          'Standard procedures and transparent reporting',
          'Trained successors for every key role',
        ],
        projects: [
          {
            title: 'Governance setup',
            tasks: [
              'Agree the structure and shura process',
              'Write role descriptions',
              'Publish the yearly calendar',
            ],
          },
          {
            title: 'Procedures and reporting',
            tasks: [
              'Document key processes',
              'Set a monthly reporting template',
              'Share financial reports transparently',
            ],
          },
        ],
        monthly: [
          'Hold the monthly coordination meeting',
          'Publish the monthly report',
          'Train one successor',
        ],
        weekly: ['Team coordination check-in', 'Update the task tracker'],
        daily: [
          'Respond to team tasks on time',
          'Record decisions and actions',
        ],
      },
    },
  },
  {
    id: 'waqt',
    number: 9,
    name: "Harishun 'ala Waqtihi",
    arabic: 'حريص على وقته',
    meaning: 'Guards their time',
    malay: 'Menjaga masa',
    why: 'By time, mankind is in loss, except those who believe and do good.',
    templates: {
      individual: {
        questions: [
          'I build my day around the prayer times.',
          'I spend little time on idle scrolling or entertainment.',
        ],
        goal: 'Treat time as life itself and fill it with purpose',
        years: [
          'Anchor every day around the five prayers',
          'Cut idle screen time by half',
          'Fixed weekly hours for learning, family and service',
        ],
        projects: [
          {
            title: 'Time audit',
            tasks: [
              'Log your time for one week',
              'Identify the biggest time leaks',
              'Design your ideal week',
            ],
          },
          {
            title: 'Barakah mornings',
            tasks: [
              'Sleep early to wake before Subuh',
              'Plan the hour after Subuh',
              'Protect it from devices',
            ],
          },
        ],
        monthly: [
          'Keep the after-Subuh routine on 25 days',
          'Average under one hour of idle screen time a day',
          'Give ten hours to service',
        ],
        weekly: ['Review your time log', 'Protect one full family time block'],
        daily: [
          'Barakah hour after Subuh',
          'Check screen time before sleeping',
        ],
      },
      family: {
        questions: [
          'Our family protects quality time together each week.',
          'Our children use their free time in beneficial ways.',
        ],
        goal: 'A family that values time and spends it with intention',
        years: [
          'A protected weekly family time block',
          "Children's holidays planned with beneficial programmes",
          'Family members volunteer time together',
        ],
        projects: [
          {
            title: 'Family time block',
            tasks: [
              'Choose a weekly time',
              'Plan activities together',
              'Keep phones away during it',
            ],
          },
          {
            title: 'Holiday planning',
            tasks: [
              'List beneficial holiday programmes',
              'Balance rest, learning and service',
              'Review what worked after each holiday',
            ],
          },
        ],
        monthly: [
          'Four family time blocks',
          'Children complete a holiday plan',
          'Volunteer as a family once',
        ],
        weekly: ['Family time block', "Plan the children's free time"],
        daily: ['Family dinner without phones', 'Homework before screens'],
      },
      community: {
        questions: [
          'Our community programmes start and end on time.',
          "Volunteers' time is respected and used well.",
        ],
        goal: 'A community that respects time and uses it for the most benefit',
        years: [
          'Programmes start on time with clear agendas',
          'Volunteer hours planned and tracked',
          'A yearly calendar that balances programmes and rest',
        ],
        projects: [
          {
            title: 'Punctual programmes',
            tasks: [
              'Publish agendas in advance',
              'Assign a timekeeper',
              'Review punctuality monthly',
            ],
          },
          {
            title: 'Volunteer hours',
            tasks: [
              'Create a volunteer roster',
              'Match tasks to availability',
              'Thank and recognise volunteers',
            ],
          },
        ],
        monthly: [
          'Every programme starts on time',
          'Track volunteer hours',
          'Review the calendar with the shura',
        ],
        weekly: ["Share next week's agenda", 'Update the volunteer roster'],
        daily: [
          'Reply to scheduling messages promptly',
          'Arrive early yourself',
        ],
      },
    },
  },
  {
    id: 'nafi',
    number: 10,
    name: "Nafi'un Lighairihi",
    arabic: 'نافع لغيره',
    meaning: 'Beneficial to others',
    malay: 'Bermanfaat kepada orang lain',
    why: 'The best of people are those most beneficial to people.',
    templates: {
      individual: {
        questions: [
          'I regularly volunteer or help others beyond my own family.',
          'People benefit from my skills, knowledge or wealth.',
        ],
        goal: 'Be a source of benefit to people wherever I am',
        years: [
          'Volunteer at least two hours a week',
          'Use a professional skill to serve a community cause',
          'Lead a lasting service project',
        ],
        projects: [
          {
            title: 'Service commitment',
            tasks: [
              'Choose a cause close to your heart',
              'Join an organisation that serves it',
              'Schedule fixed weekly service hours',
            ],
          },
          {
            title: 'Skill-based service',
            tasks: [
              'Identify a skill others need',
              'Offer it to a community group',
              'Measure the benefit delivered',
            ],
          },
        ],
        monthly: [
          'Eight hours of volunteering',
          'Deliver one skill-based contribution',
          'Lead one service project activity',
        ],
        weekly: ['Two hours of service', 'Give sadaqah, even if small'],
        daily: [
          'Help one person, even in a small way',
          "Make du'a for others by name",
        ],
      },
      family: {
        questions: [
          'Our family serves neighbours and the community together.',
          'Our children are learning to give, share and help others.',
        ],
        goal: 'A family that is a blessing to its neighbours and community',
        years: [
          'A monthly family service activity',
          'Children run their own small charity project',
          'The family adopts a long-term cause or community',
        ],
        projects: [
          {
            title: 'Family service day',
            tasks: [
              'Choose a monthly cause',
              'Prepare for it as a family',
              'Reflect together afterwards',
            ],
          },
          {
            title: "Children's charity project",
            tasks: [
              'Children choose a cause',
              'Plan a small fundraiser',
              'Deliver the help in person',
            ],
          },
        ],
        monthly: [
          'One family service day',
          "The children's project reaches its target",
          'Visit the adopted cause',
        ],
        weekly: ['Fill the family sadaqah box', 'Help a neighbour'],
        daily: [
          'Share food or a kind act',
          'Children put coins in the sadaqah box',
        ],
      },
      community: {
        questions: [
          'Our community knows the needs of its poorest members and responds.',
          'We work with others to serve society beyond our own members.',
        ],
        goal: 'A community that serves society and leaves no one in need',
        years: [
          'Community needs and assets mapped',
          'Regular welfare programmes for the poor, sick and elderly',
          'Partnerships that serve the wider society',
        ],
        projects: [
          {
            title: 'Community mapping',
            tasks: [
              'Survey households',
              'Identify needs and assets',
              'Share findings with the shura',
            ],
          },
          {
            title: 'Welfare programme',
            tasks: [
              'Set up a welfare fund',
              'Organise food and visiting rosters',
              'Track and report the help delivered',
            ],
          },
        ],
        monthly: [
          'Visit and support ten families',
          'Deliver the monthly welfare programme',
          'One joint project with a partner',
        ],
        weekly: ['Welfare team rounds', 'Update the needs list'],
        daily: ['Respond to urgent cases', 'Personal sadaqah'],
      },
    },
  },
]

export const MUWASAFAT_BY_ID = Object.fromEntries(
  MUWASAFAT.map((m) => [m.id, m]),
) as Record<MuwasafatId, Muwasafat>
