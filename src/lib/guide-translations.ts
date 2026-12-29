import type { Locale } from "@/lib/i18n";
import type { MigrationGuide, GuideSection } from "@/lib/guides";

export type GuideTranslation = {
  title: string;
  summary: string;
  sections: GuideSection[];
  reviewStatus: "draft" | "reviewed";
};

type TranslationSet = Record<Locale, GuideTranslation>;

const translations: Record<string, TranslationSet> = {
  "migration-basics": {
    en: {
      title: "Migration basics for international students",
      summary: "Understand the difference between a visa, migration registration, and a residence permit before preparing an application.",
      reviewStatus: "draft",
      sections: [
        { heading: "Three different things", paragraphs: ["A visa (when required) is an entry and stay document. Migration registration records where a foreign citizen is staying. A residence permit is a separate immigration status issued under the applicable law.", "These documents do different jobs. Having one does not automatically mean that the requirements for the others have been completed."] },
        { heading: "Keep your records consistent", paragraphs: ["Keep copies of your passport, visa (if applicable), migration card (if issued), registration notice, university documents, and any application receipts. Check that names, dates, passport numbers, and addresses match across documents.", "Tell the responsible host, university office, or migration authority when your circumstances change. The responsible person and procedure depend on the situation."] },
        { heading: "Before you act", bullets: ["Identify the exact status or service you are applying for.", "Check the current federal rules and the instructions of the competent regional МВД office or authorized service provider.", "Confirm the current document list, appointment method, fees, medical requirements, and submission location before travelling.", "Do not rely on another student's checklist as a universal legal requirement."] },
      ],
    },
    fa: {
      title: "مبانی مهاجرت برای دانشجویان بین‌المللی",
      summary: "پیش از آماده‌کردن درخواست، تفاوت میان ویزا، ثبت مهاجرتی و اجازه اقامت را بشناسید.",
      reviewStatus: "draft",
      sections: [
        { heading: "سه موضوع متفاوت", paragraphs: ["ویزا (در مواردی که لازم است) سند ورود و اقامت است. ثبت مهاجرتی محل اقامت تبعه خارجی را ثبت می‌کند. اجازه اقامت، وضعیت مهاجرتی جداگانه‌ای است که بر اساس قانون مربوط صادر می‌شود.", "این اسناد وظایف متفاوتی دارند. داشتن یکی از آن‌ها به‌طور خودکار به این معنا نیست که شرایط مربوط به اسناد دیگر نیز انجام شده است."] },
        { heading: "هماهنگی اطلاعات اسناد", paragraphs: ["از گذرنامه، ویزا (در صورت وجود)، کارت مهاجرت (در صورت صدور)، برگه ثبت محل اقامت، اسناد دانشگاه و رسیدهای درخواست نسخه نگه دارید. نام، تاریخ، شماره گذرنامه و نشانی را در همه اسناد مقایسه کنید.", "در صورت تغییر شرایط، مسئول میزبان، دفتر دانشگاه یا مرجع مهاجرتی مربوط را مطلع کنید. شخص مسئول و روند کار به وضعیت شما بستگی دارد."] },
        { heading: "پیش از اقدام", bullets: ["وضعیت یا خدمت دقیقی را که برای آن درخواست می‌دهید مشخص کنید.", "قوانین فدرال جاری و دستورالعمل اداره منطقه‌ای صلاحیت‌دار МВД یا ارائه‌دهنده مجاز خدمات را بررسی کنید.", "پیش از مراجعه، فهرست فعلی اسناد، روش گرفتن وقت، هزینه‌ها، الزامات پزشکی و محل تحویل درخواست را تأیید کنید.", "فهرست اسناد یک دانشجوی دیگر را به‌عنوان الزام قانونی همگانی در نظر نگیرید."] },
      ],
    },
    ru: {
      title: "Основы миграционных правил для иностранных студентов",
      summary: "Перед подготовкой заявления разберитесь в различиях между визой, миграционным учётом и видом на жительство.",
      reviewStatus: "draft",
      sections: [
        { heading: "Три разных понятия", paragraphs: ["Виза (если она требуется) является документом для въезда и пребывания. Миграционный учёт фиксирует место пребывания иностранного гражданина. Вид на жительство — отдельный миграционный статус, который оформляется на основании применимого законодательства.", "У этих документов разные функции. Наличие одного документа само по себе не означает, что выполнены требования для получения остальных."] },
        { heading: "Проверяйте согласованность документов", paragraphs: ["Сохраняйте копии паспорта, визы (если применимо), миграционной карты (если выдана), уведомления о постановке на учёт, документов университета и квитанций о подаче заявлений. Сверяйте написание имени, даты, номера паспорта и адреса во всех документах.", "При изменении обстоятельств сообщайте об этом принимающей стороне, в университет или компетентный миграционный орган. Ответственное лицо и порядок действий зависят от ситуации."] },
        { heading: "Перед подачей", bullets: ["Определите, на какой именно статус или услугу вы подаёте заявление.", "Проверьте действующие федеральные нормы и инструкции компетентного регионального подразделения МВД или уполномоченного поставщика услуг.", "До поездки уточните актуальный перечень документов, способ записи, сборы, медицинские требования и место подачи.", "Не считайте список документов другого студента универсальным юридическим требованием."] },
      ],
    },
    ar: {
      title: "أساسيات الهجرة للطلاب الدوليين",
      summary: "افهم الفرق بين التأشيرة والتسجيل لدى سلطات الهجرة وتصريح الإقامة قبل إعداد الطلب.",
      reviewStatus: "draft",
      sections: [
        { heading: "ثلاثة أمور مختلفة", paragraphs: ["التأشيرة، عند اشتراطها، وثيقة للدخول والإقامة. ويسجل التسجيل لدى سلطات الهجرة مكان إقامة المواطن الأجنبي. أما تصريح الإقامة فهو وضع هجرة مستقل يصدر وفق القانون المعمول به.", "لكل وثيقة وظيفة مختلفة. ولا يعني امتلاك إحداها تلقائياً استيفاء متطلبات الوثائق الأخرى."] },
        { heading: "حافظ على تطابق بياناتك", paragraphs: ["احتفظ بنسخ من جواز السفر والتأشيرة إن وجدت وبطاقة الهجرة إن صدرت وإشعار التسجيل ووثائق الجامعة وإيصالات الطلبات. تحقق من تطابق الأسماء والتواريخ وأرقام جواز السفر والعناوين في جميع الوثائق.", "أبلغ الجهة المضيفة أو مكتب الجامعة أو سلطة الهجرة المختصة عند تغير ظروفك. وتختلف الجهة المسؤولة والإجراءات بحسب الحالة."] },
        { heading: "قبل اتخاذ أي إجراء", bullets: ["حدد الوضع القانوني أو الخدمة التي تريد التقدم إليها بدقة.", "تحقق من القواعد الاتحادية السارية وتعليمات مكتب МВД الإقليمي المختص أو مقدم الخدمة المعتمد.", "أكد قائمة الوثائق الحالية وطريقة حجز الموعد والرسوم والمتطلبات الطبية ومكان التقديم قبل الذهاب.", "لا تعتبر قائمة طالب آخر متطلباً قانونياً عاماً ينطبق على الجميع."] },
      ],
    },
  },
  rvpo: {
    en: {
      title: "РВПО — temporary residence for education",
      summary: "A high-level explanation of the education-based temporary residence permit and who may qualify under Article 6.2.",
      reviewStatus: "draft",
      sections: [
        { heading: "Who the education route covers", paragraphs: ["Article 6.2 describes an education-based temporary residence permit for eligible foreign citizens studying full-time in specified higher-education or postgraduate programmes at a state educational or state scientific organization. The law also refers to state accreditation for the listed higher-education programmes.", "Do not assume that every university, course, study format, or private educational institution qualifies. Confirm the institution's legal status, programme, study format, and accreditation before preparing an application."] },
        { heading: "Application and checks", paragraphs: ["The law provides for an application to the territorial МВД body in the Russian region where the person studies, either directly or through an authorized route. It also provides for electronic submission through the Unified Portal of Public Services.", "The law requires fingerprint registration and photographing, subject to the different timing stated for an electronic application, and requires medical examination under Article 4.2. The exact practical sequence and supporting document list must be checked with the receiving authority."] },
        { heading: "Validity and changes in study", paragraphs: ["Under Article 6.2, the permit is issued for the period of the qualifying study programme plus 180 calendar days after the end of the study period. The law states that МВД decides whether to issue or refuse the permit within two months after the application.", "The law sets a 30-day deadline for a permit holder who is expelled in connection with a qualifying transfer to another state educational or scientific organization to provide evidence of enrolment at the new organization. Other changes in study status can have separate consequences; ask МВД and your university before changing or ending your studies."] },
        { heading: "Important", bullets: ["The legal route is not the same as an ordinary РВП; check that you are reading the rules for РВПО.", "A student's report about an officer, fee, medical centre, appointment, or local document checklist is personal experience, not a nationwide rule.", "Do not use an old checklist without checking the current version and your region."] },
      ],
    },
    fa: {
      title: "РВПО — اجازه اقامت موقت برای تحصیل",
      summary: "توضیحی کلی درباره اجازه اقامت موقت مبتنی بر تحصیل و افرادی که ممکن است طبق ماده ۶.۲ واجد شرایط باشند.",
      reviewStatus: "draft",
      sections: [
        { heading: "این مسیر تحصیلی شامل چه کسانی می‌شود؟", paragraphs: ["ماده ۶.۲ برای اتباع خارجی واجد شرایطی که به‌صورت تمام‌وقت در برنامه‌های مشخص آموزش عالی یا تحصیلات تکمیلی در یک سازمان آموزشی دولتی یا سازمان علمی دولتی تحصیل می‌کنند، اجازه اقامت موقت مبتنی بر تحصیل را پیش‌بینی می‌کند. قانون همچنین برای برنامه‌های مشخص آموزش عالی به اعتباربخشی دولتی اشاره دارد.", "فرض نکنید که هر دانشگاه، دوره، شکل تحصیل یا مؤسسه آموزشی خصوصی واجد شرایط است. پیش از آماده‌کردن درخواست، وضعیت حقوقی مؤسسه، برنامه تحصیلی، شکل تحصیل و اعتباربخشی را تأیید کنید."] },
        { heading: "درخواست و بررسی‌ها", paragraphs: ["قانون امکان ارائه درخواست به واحد سرزمینی МВД در منطقه روسیه‌ای محل تحصیل را به‌صورت مستقیم یا از مسیر مجاز پیش‌بینی می‌کند. همچنین امکان ارسال الکترونیکی از طریق درگاه واحد خدمات دولتی وجود دارد.", "قانون ثبت اثر انگشت و عکاسی را الزامی می‌داند؛ زمان‌بندی آن برای درخواست الکترونیکی ممکن است متفاوت باشد. معاینه پزشکی طبق ماده ۴.۲ نیز لازم است. ترتیب عملی دقیق و فهرست اسناد پشتیبان را باید از مرجع دریافت‌کننده تأیید کنید."] },
        { heading: "مدت اعتبار و تغییرات تحصیلی", paragraphs: ["طبق ماده ۶.۲، اجازه برای مدت برنامه تحصیلی واجد شرایط به‌اضافه ۱۸۰ روز تقویمی پس از پایان دوره تحصیل صادر می‌شود. قانون بیان می‌کند که МВД ظرف دو ماه پس از درخواست درباره صدور یا رد اجازه تصمیم می‌گیرد.", "قانون برای دارنده اجازه‌ای که در ارتباط با انتقال واجد شرایط به سازمان آموزشی یا علمی دولتی دیگر اخراج شده است، مهلت ۳۰ روزه‌ای برای ارائه مدرک ثبت‌نام در سازمان جدید تعیین می‌کند. تغییرات دیگر در وضعیت تحصیل ممکن است پیامدهای جداگانه داشته باشد؛ پیش از تغییر یا پایان تحصیل از МВД و دانشگاه سؤال کنید."] },
        { heading: "نکات مهم", bullets: ["این مسیر قانونی با РВП معمولی یکسان نیست؛ مطمئن شوید مقررات مربوط به РВПО را می‌خوانید.", "گزارش دانشجو درباره کارمند، هزینه، مرکز پزشکی، وقت ملاقات یا فهرست محلی اسناد، تجربه شخصی است و قاعده سراسری محسوب نمی‌شود.", "بدون بررسی نسخه فعلی و منطقه خود از فهرست قدیمی اسناد استفاده نکنید."] },
      ],
    },
    ru: {
      title: "РВПО — разрешение на временное проживание в целях получения образования",
      summary: "Общее объяснение временного проживания на основании обучения и категорий лиц, которые могут подпадать под статью 6.2.",
      reviewStatus: "draft",
      sections: [
        { heading: "На кого распространяется образовательный порядок", paragraphs: ["Статья 6.2 предусматривает разрешение на временное проживание в целях получения образования для определённых иностранных граждан, которые обучаются очно по установленным программам высшего или послевузовского образования в государственной образовательной или государственной научной организации. Для перечисленных программ высшего образования закон также предусматривает условие о государственной аккредитации.", "Не следует считать, что подходит любой вуз, курс, формат обучения или частная образовательная организация. До подготовки заявления проверьте правовой статус организации, программу, форму обучения и аккредитацию."] },
        { heading: "Подача заявления и проверки", paragraphs: ["Закон предусматривает подачу заявления в территориальный орган МВД в регионе России, где человек обучается, лично либо через предусмотренный уполномоченный способ. Также предусмотрена электронная подача через Единый портал государственных услуг.", "Закон требует прохождения дактилоскопической регистрации и фотографирования; для электронного заявления установлены особенности сроков. Также требуется медицинское освидетельствование по статье 4.2. Точную последовательность действий и перечень подтверждающих документов необходимо уточнить в принимающем органе."] },
        { heading: "Срок действия и изменения в обучении", paragraphs: ["По статье 6.2 разрешение выдаётся на период соответствующей программы обучения и ещё на 180 календарных дней после окончания периода обучения. Закон устанавливает, что МВД принимает решение о выдаче или отказе в течение двух месяцев после подачи заявления.", "Для владельца разрешения, отчисленного в связи с предусмотренным законом переводом в другую государственную образовательную или научную организацию, установлен срок 30 дней для предоставления подтверждения зачисления в новую организацию. Другие изменения статуса обучения могут иметь отдельные последствия; до перевода или прекращения обучения обратитесь в МВД и университет."] },
        { heading: "Важно", bullets: ["Этот правовой режим отличается от обычного РВП; убедитесь, что изучаете правила именно РВПО.", "Сообщение студента о сотруднике, плате, медицинском центре, записи или местном перечне документов является личным опытом, а не общероссийским правилом.", "Не используйте старый список документов, не проверив актуальную редакцию и требования вашего региона."] },
      ],
    },
    ar: {
      title: "РВПО — الإقامة المؤقتة لغرض الدراسة",
      summary: "شرح عام لتصريح الإقامة المؤقتة القائم على الدراسة والفئات التي قد تستوفي شروط المادة 6.2.",
      reviewStatus: "draft",
      sections: [
        { heading: "من يشمله مسار الدراسة؟", paragraphs: ["تنص المادة 6.2 على تصريح إقامة مؤقتة لغرض الدراسة لفئات مؤهلة من المواطنين الأجانب الذين يدرسون بدوام كامل في برامج محددة للتعليم العالي أو الدراسات العليا لدى مؤسسة تعليمية حكومية أو مؤسسة علمية حكومية. ويشير القانون أيضاً إلى الاعتماد الحكومي لبرامج التعليم العالي المحددة.", "لا تفترض أن كل جامعة أو دورة أو نمط دراسة أو مؤسسة تعليمية خاصة مؤهلة. تحقق من الوضع القانوني للمؤسسة والبرنامج ونمط الدراسة والاعتماد قبل إعداد الطلب."] },
        { heading: "الطلب والإجراءات", paragraphs: ["ينص القانون على تقديم الطلب إلى الجهة الإقليمية التابعة لـ МВД في المنطقة الروسية التي يدرس فيها الشخص، مباشرة أو من خلال مسار معتمد. كما يتيح التقديم الإلكتروني عبر البوابة الموحدة للخدمات الحكومية.", "يشترط القانون تسجيل البصمات والتصوير، مع اختلاف التوقيت المحدد للطلب الإلكتروني، كما يشترط الفحص الطبي بموجب المادة 4.2. يجب تأكيد التسلسل العملي الدقيق وقائمة الوثائق الداعمة لدى الجهة التي تستقبل الطلب."] },
        { heading: "مدة التصريح والتغييرات الدراسية", paragraphs: ["بموجب المادة 6.2، يصدر التصريح لمدة البرنامج الدراسي المؤهل إضافة إلى 180 يوماً تقويمياً بعد انتهاء فترة الدراسة. وينص القانون على أن МВД تتخذ قرار الإصدار أو الرفض خلال شهرين من تقديم الطلب.", "يحدد القانون مهلة 30 يوماً لحامل التصريح الذي فُصل بسبب انتقال مستوفٍ للشروط إلى مؤسسة تعليمية أو علمية حكومية أخرى لتقديم ما يثبت تسجيله في المؤسسة الجديدة. وقد تترتب آثار منفصلة على التغييرات الأخرى في الوضع الدراسي؛ استشر МВД والجامعة قبل تغيير الدراسة أو إنهائها."] },
        { heading: "مهم", bullets: ["هذا المسار القانوني ليس هو РВП العادي؛ تأكد من أنك تقرأ قواعد РВПО تحديداً.", "تقرير الطالب عن موظف أو رسوم أو مركز طبي أو موعد أو قائمة وثائق محلية هو تجربة شخصية وليس قاعدة تسري في جميع أنحاء روسيا.", "لا تستخدم قائمة قديمة قبل التحقق من النسخة الحالية ومتطلبات منطقتك."] },
      ],
    },
  },
  vnzh: {
    en: {
      title: "ВНЖ — permanent residence permit",
      summary: "Understand the general residence route and the special post-study route for holders of РВПО.",
      reviewStatus: "draft",
      sections: [
        { heading: "There is more than one route", paragraphs: ["Article 8 contains a general route for a foreign citizen who has lived in Russia for at least one year on the basis of a temporary residence permit, as well as categories that may apply without first obtaining an ordinary temporary residence permit.", "A separate provision, Article 8(1.1), concerns a person who holds РВПО and has completed a qualifying programme at a state educational or state scientific organization. The programme types and accreditation conditions are specified in the law."] },
        { heading: "After completing studies with РВПО", paragraphs: ["Article 8(1.1) provides a ВНЖ route after completion of the qualifying programme. Article 8(2.1) states that an eligible person covered by Article 8(1.1) may submit the application within three years after completing the programme without first obtaining an ordinary РВП. Eligibility still depends on the statutory programme and institution conditions.", "Do not treat reports that a particular regional officer asks for a job, a job related to the degree, or continued study as a universal statutory condition. If a local office asks for additional evidence, request the legal basis and current official document list."] },
        { heading: "Prepare carefully", bullets: ["Confirm that your РВПО and completed programme meet the statutory route.", "Check the current application form, filing channel, medical examination rules, fingerprinting requirements, fee (if any), and regional submission instructions.", "Keep official proof of programme completion and copies of your immigration documents.", "Ask the receiving МВД office to clarify any additional document request and its legal basis."] },
      ],
    },
    fa: {
      title: "ВНЖ — اجازه اقامت دائم",
      summary: "با مسیر عمومی اقامت و مسیر ویژه پس از تحصیل برای دارندگان РВПО آشنا شوید.",
      reviewStatus: "draft",
      sections: [
        { heading: "بیش از یک مسیر وجود دارد", paragraphs: ["ماده ۸ مسیر عمومی را برای تبعه خارجی‌ای پیش‌بینی می‌کند که دست‌کم یک سال بر اساس اجازه اقامت موقت در روسیه زندگی کرده است؛ همچنین گروه‌هایی می‌توانند بدون دریافت قبلی РВП معمولی درخواست دهند.", "حکم جداگانه ماده ۸(۱.۱) درباره فردی است که РВПО دارد و برنامه واجد شرایطی را در یک سازمان آموزشی دولتی یا سازمان علمی دولتی به پایان رسانده است. انواع برنامه‌ها و شرایط اعتباربخشی در قانون مشخص شده‌اند."] },
        { heading: "پس از پایان تحصیل با РВПО", paragraphs: ["ماده ۸(۱.۱) پس از تکمیل برنامه واجد شرایط، مسیر دریافت ВНЖ را فراهم می‌کند. ماده ۸(۲.۱) می‌گوید فرد واجد شرایط مشمول ماده ۸(۱.۱) می‌تواند تا سه سال پس از پایان برنامه درخواست دهد، بدون آن‌که ابتدا РВП معمولی بگیرد. واجد شرایط بودن همچنان به شرایط قانونی برنامه و مؤسسه بستگی دارد.", "گزارش‌هایی را که می‌گویند یک کارمند منطقه‌ای خاص درخواست شغل، شغل مرتبط با مدرک یا ادامه تحصیل می‌کند، شرط قانونی همگانی تلقی نکنید. اگر اداره محلی مدرک اضافی خواست، مبنای قانونی و فهرست رسمی فعلی اسناد را درخواست کنید."] },
        { heading: "با دقت آماده شوید", bullets: ["تأیید کنید که РВПО و برنامه تکمیل‌شده شما با مسیر قانونی مطابقت دارد.", "فرم فعلی درخواست، روش تحویل، مقررات معاینه پزشکی، الزامات انگشت‌نگاری، هزینه احتمالی و دستورالعمل منطقه‌ای ارائه درخواست را بررسی کنید.", "مدرک رسمی پایان برنامه و نسخه اسناد مهاجرتی خود را نگه دارید.", "از اداره دریافت‌کننده МВД بخواهید هر درخواست سند اضافی و مبنای قانونی آن را توضیح دهد."] },
      ],
    },
    ru: {
      title: "ВНЖ — вид на жительство",
      summary: "Общие основания для получения вида на жительство и специальный порядок после обучения для владельцев РВПО.",
      reviewStatus: "draft",
      sections: [
        { heading: "Существует несколько оснований", paragraphs: ["Статья 8 предусматривает общий порядок для иностранного гражданина, который прожил в России не менее одного года на основании разрешения на временное проживание, а также категории лиц, которые могут обратиться без предварительного получения обычного РВП.", "Отдельное положение статьи 8(1.1) касается лица, имеющего РВПО и завершившего соответствующую программу в государственной образовательной или государственной научной организации. Виды программ и условия аккредитации определены законом."] },
        { heading: "После завершения обучения с РВПО", paragraphs: ["Статья 8(1.1) предусматривает возможность получения ВНЖ после завершения соответствующей программы. Согласно статье 8(2.1), лицо, подпадающее под статью 8(1.1), может подать заявление в течение трёх лет после завершения программы без предварительного получения обычного РВП. Право на этот порядок по-прежнему зависит от установленных законом требований к программе и организации.", "Не считайте сообщения о том, что конкретный региональный сотрудник требует работу, работу по специальности или продолжение обучения, универсальным требованием закона. Если местное подразделение просит дополнительные документы, запросите правовое основание и актуальный официальный перечень."] },
        { heading: "Подготовьтесь внимательно", bullets: ["Убедитесь, что ваше РВПО и завершённая программа соответствуют предусмотренному законом основанию.", "Проверьте актуальную форму заявления, способ подачи, правила медицинского освидетельствования, требования к дактилоскопии, возможную пошлину и региональные инструкции.", "Сохраните официальное подтверждение завершения программы и копии миграционных документов.", "Попросите принимающее подразделение МВД разъяснить запрос дополнительных документов и его правовое основание."] },
      ],
    },
    ar: {
      title: "ВНЖ — تصريح الإقامة",
      summary: "تعرّف على المسار العام للإقامة والمسار الخاص بعد الدراسة لحاملي РВПО.",
      reviewStatus: "draft",
      sections: [
        { heading: "هناك أكثر من مسار", paragraphs: ["تتضمن المادة 8 مساراً عاماً للمواطن الأجنبي الذي أقام في روسيا لمدة سنة واحدة على الأقل بموجب تصريح إقامة مؤقتة، كما تتضمن فئات يمكنها التقديم دون الحصول أولاً على РВП العادي.", "ويتناول حكم منفصل في المادة 8(1.1) الشخص الحاصل على РВПО والذي أتم برنامجاً مؤهلاً في مؤسسة تعليمية حكومية أو مؤسسة علمية حكومية. ويحدد القانون أنواع البرامج وشروط الاعتماد."] },
        { heading: "بعد إكمال الدراسة مع РВПО", paragraphs: ["تنص المادة 8(1.1) على مسار للحصول على ВНЖ بعد إكمال البرنامج المؤهل. وتنص المادة 8(2.1) على أن الشخص المؤهل المشمول بالمادة 8(1.1) يمكنه تقديم الطلب خلال ثلاث سنوات من إكمال البرنامج دون الحصول أولاً على РВП العادي. ويظل الاستحقاق مرتبطاً بشروط البرنامج والمؤسسة المنصوص عليها في القانون.", "لا تعتبر التقارير التي تفيد بأن موظفاً إقليمياً معيناً يطلب وظيفة أو وظيفة مرتبطة بالشهادة أو مواصلة الدراسة شرطاً قانونياً عاماً. إذا طلب مكتب محلي وثائق إضافية، فاطلب الأساس القانوني والقائمة الرسمية الحالية للوثائق."] },
        { heading: "استعد بعناية", bullets: ["تحقق من أن РВПО والبرنامج الذي أكملته يستوفيان شروط المسار القانوني.", "راجع نموذج الطلب الحالي وطريقة التقديم وقواعد الفحص الطبي ومتطلبات البصمات وأي رسوم وتعليمات التقديم الإقليمية.", "احتفظ بإثبات رسمي لإكمال البرنامج وبنسخ من وثائق الهجرة.", "اطلب من مكتب МВД الذي يستقبل الطلب توضيح أي طلب لوثائق إضافية والأساس القانوني له."] },
      ],
    },
  },
};

export function getGuideTranslation(guide: MigrationGuide, locale: Locale): GuideTranslation {
  return translations[guide.slug]?.[locale] ?? {
    title: guide.title,
    summary: guide.summary,
    sections: guide.sections,
    reviewStatus: "draft",
  };
}
