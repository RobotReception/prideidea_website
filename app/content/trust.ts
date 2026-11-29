export type TrustKey = "privacy" | "terms" | "data-deletion" | "security" | "support" | "whatsapp";
type Pair = [string, string];
type Section = { title: Pair; paragraphs: Pair[] };
type TrustContent = { title: Pair; description: Pair; draft?: boolean; sections: Section[] };
export const trustLinks: { key: TrustKey; href: string; label: Pair }[] = [
  { key: "privacy", href: "/privacy", label: ["الخصوصية", "Privacy"] },
  { key: "terms", href: "/terms", label: ["شروط الخدمة", "Terms of service"] },
  { key: "data-deletion", href: "/data-deletion", label: ["حذف البيانات", "Data deletion"] },
  { key: "security", href: "/security", label: ["الأمان", "Security"] },
  { key: "support", href: "/support", label: ["الدعم", "Support"] },
  { key: "whatsapp", href: "/integrations/whatsapp", label: ["تكامل واتساب", "WhatsApp integration"] },
];
export const trustContent: Record<TrustKey, TrustContent> = {
  "privacy": {
  "title": [
    "سياسة الخصوصية",
    "Privacy policy"
  ],
  "description": [
    "تعرف على البيانات التي نعالجها، وأغراض استخدامها، وخياراتك في الوصول إليها وحذفها.",
    "The information we process, why we use it, and your options for access and deletion."
  ],
  "sections": [
    {
      "title": [
        "الجهة المشغلة ونطاق السياسة",
        "Operator and scope"
      ],
      "paragraphs": [
        [
          "تُشغّل برايد آيديا لأنظمة الذكاء الاصطناعي (PRIDEA) موقع prideidea.com ومنصة «داري» لإدارة تواصل المؤسسات مع عملائها. بيانات التسجيل: سجل تجاري رقم 1009422 وقيد اسم تجاري رقم 20006300 بتاريخ 28 ديسمبر 2024، صادر من مكتب أمانة العاصمة في الجمهورية اليمنية. توضّح هذه السياسة معالجة المعلومات عند زيارة الموقع، أو التواصل معنا، أو استخدام المنصة والقنوات المرتبطة بها.",
          "PRIDEA operates under the registered Arabic trade name «برايد آيديا لأنظمة الذكاء الاصطناعي», commercial register no. 1009422 and trade-name registration no. 20006300, dated December 28, 2024 and issued by the Capital Secretariat office in the Republic of Yemen. PRIDEA operates prideidea.com and DarAI, a platform for managing business customer communication. This policy covers visits to the website, inquiries, platform use and connected channels."
        ],
        [
          "تحدد المؤسسة العميلة كيفية استخدام بيانات عملائها وتزوّدنا بتعليمات المعالجة ضمن نطاق الخدمة المتفق عليه. ونعالج بيانات التواصل والحساب لأغراض إدارة العلاقة مع المؤسسة وتشغيل الخدمة ودعمها.",
          "Customer organizations determine how their customer data is used and provide processing instructions within the agreed service scope. We also process contact and account information to manage the business relationship, operate the service and provide support."
        ]
      ]
    },
    {
      "title": [
        "البيانات التي نجمعها ونعالجها",
        "Information we collect and process"
      ],
      "paragraphs": [
        [
          "تشمل طلبات التواصل الاسم والجهة والمسمى الوظيفي والبريد الإلكتروني ورقم الهاتف والقطاع ومجال الاهتمام ومحتوى الرسالة. يجهّز نموذج الموقع هذه البيانات في رسالة واتساب إلى الرقم الذي تختاره، ولا ينشئ بحد ذاته سجل طلب في قاعدة بيانات الموقع. عند إرسال الرسالة نستقبل محتواها عبر واتساب وفق سياساته.",
          "Contact inquiries include your name, organization, role, email, phone number, sector, interest and message. The website form prepares this information as a WhatsApp message to the number you choose; it does not itself create an inquiry record in a website database. When you send the message, we receive its contents through WhatsApp under its policies."
        ],
        [
          "قد تشمل بيانات المنصة معلومات المؤسسة والمستخدمين والأدوار والصلاحيات؛ وأسماء جهات الاتصال وأرقامها؛ والرسائل والمحادثات والوسائط والمرفقات وأوقاتها وحالاتها وملخصاتها. كما تشمل معرفات حسابات القنوات وإعداداتها وبيانات التفويض اللازمة للربط، ومستندات المعرفة وتعليمات المساعد والتمثيلات المتجهية المرتبطة بها.",
          "Platform data may include organization, user, role and permission information; contact names and numbers; messages, conversations, media, attachments, timestamps, statuses and summaries. It may also include channel account identifiers, settings and authorization credentials required for connection, knowledge documents, assistant instructions and related vector representations."
        ],
        [
          "قد تتضمن سجلات تشغيل الموقع والمنصة عنوان الاتصال ومعلومات المتصفح والجهاز وأوقات الطلبات والأخطاء، بحسب إعدادات الاستضافة والخدمة.",
          "Website and platform operational logs may include connection addresses, browser and device information, request times and errors, depending on hosting and service configuration."
        ]
      ]
    },
    {
      "title": [
        "كيف نستخدم المعلومات",
        "How information is used"
      ],
      "paragraphs": [
        [
          "نستخدم المعلومات للرد على الطلبات، وإدارة الحسابات والصلاحيات، وإرسال الرسائل واستقبالها، وتنظيم المحادثات، وتشغيل الأتمتة والبحث في المعرفة والتلخيص والمساعدة في الرد، وإعداد التقارير، وتقديم الدعم ومتابعة الأعطال والأمان. يتحدد نطاق كل وظيفة بحسب الاشتراك وإعدادات المؤسسة واتفاقية الخدمة.",
          "Information is used to answer inquiries, administer accounts and permissions, send and receive messages, organize conversations, run automation, knowledge search, summarization and response assistance, produce reports, provide support and monitor faults and security. Each function depends on the subscription, organization settings and service agreement."
        ]
      ]
    },
    {
      "title": [
        "الاستضافة والجهات التي تعالج البيانات",
        "Hosting and service providers"
      ],
      "paragraphs": [
        [
          "تُستضاف الخدمة السحابية على بنية Contabo، كما تتوفر استضافة داخل بيئة المؤسسة للعملاء الذين يتفقون على هذا الخيار. تختلف منطقة الخادم وموقع التخزين بحسب إعداد النشر؛ ويمكن طلب تفاصيل بيئة الخدمة قبل التعاقد. الاستضافة المحلية لا تعني أن جميع وظائف القنوات والذكاء الاصطناعي تعمل دون اتصال خارجي.",
          "The cloud service uses Contabo infrastructure. Deployment in a customer organization’s own environment is also available by agreement. Server region and storage location depend on deployment configuration; service-environment details can be requested before contracting. Local deployment does not mean that every channel or AI function operates without external connections."
        ],
        [
          "تتبادل الخدمة المعلومات اللازمة مع القنوات التي تربطها المؤسسة، مثل واتساب وفيسبوك وإنستغرام. وقد يعالج مزودو الاستضافة والذكاء الاصطناعي المعلومات اللازمة لتقديم الوظائف المفعلة. يمكن أن تقع المعالجة خارج اليمن بحسب منطقة الخادم والمزود المختار، وتخضع الخدمات الخارجية لشروطها وسياساتها.",
          "The service exchanges necessary information with channels connected by the organization, such as WhatsApp, Facebook and Instagram. Hosting and AI providers may process information needed for enabled functions. Processing may occur outside Yemen depending on server region and the selected provider. External services have their own terms and privacy policies."
        ]
      ]
    },
    {
      "title": [
        "الذكاء الاصطناعي ومعالجة المحتوى",
        "AI and content processing"
      ],
      "paragraphs": [
        [
          "تدعم داري نماذج محلية وتكاملات مع خدمات Google وOpenAI. يحدد إعداد الخدمة الوظائف التي تستخدم كل مزود. وقد تشمل المدخلات محتوى المحادثة وسياق المعرفة وتعليمات المساعد وبيانات العميل المرتبطة بالطلب؛ لذلك لا نعرض هذه المعالجة على أنها مجهولة الهوية تلقائيًا.",
          "DarAI supports local models and integrations with Google and OpenAI services. Service configuration determines which functions use each provider. Inputs may include conversation content, knowledge context, assistant instructions and customer information relevant to the request; this processing is not presented as automatically anonymous."
        ],
        [
          "تختلف قواعد حفظ المدخلات واستخدامها لدى المزود بحسب الخدمة والعقد والإعداد. لا تتضمن هذه السياسة ضمانًا موحدًا بعدم الاحتفاظ بالبيانات أو عدم استخدامها في التدريب لدى جميع المزودين. اطلب توضيح مسار المعالجة والإعدادات المطبقة على خدمتك قبل إدخال بيانات حساسة.",
          "Provider rules for retaining and using inputs differ by service, contract and configuration. This policy does not offer a uniform guarantee of non-retention or exclusion from training across all providers. Request details of your service’s processing flow and configuration before submitting sensitive information."
        ]
      ]
    },
    {
      "title": [
        "مدة الاحتفاظ والنسخ الاحتياطية",
        "Retention and backups"
      ],
      "paragraphs": [
        [
          "لا تُحذف المحادثات تلقائيًا بمجرد إغلاقها أو انتهاء نافذة المراسلة. تبقى البيانات التشغيلية محفوظة ما لم يُطلب حذفها أو تُحدّد ترتيبات أخرى في اتفاقية الخدمة. ينبغي للمؤسسة تحديد احتياجاتها للاحتفاظ والحذف عند إعداد الخدمة.",
          "Conversations are not automatically deleted when closed or when a messaging window ends. Operational data remains stored unless deletion is requested or other arrangements are defined in the service agreement. Organizations should specify retention and deletion needs during service setup."
        ],
        [
          "تُنشأ نسخ احتياطية دورية، عادةً بصورة يومية، وفق إعداد بيئة النشر. حذف البيانات من البيئة التشغيلية لا يعني محو النسخ السابقة في اللحظة نفسها. تُوضّح طريقة التعامل مع النسخ ونطاقها للعميل عند معالجة طلب الحذف، وقد تبقى بعض السجلات عند وجود التزام قانوني يوجب الاحتفاظ بها.",
          "Periodic backups are made, usually daily, according to deployment settings. Deletion from the operational environment does not erase earlier backups at the same moment. Backup handling and scope are explained to the customer when a deletion request is processed. Some records may remain where retention is legally required."
        ]
      ]
    },
    {
      "title": [
        "الوصول والتصحيح وطلب الحذف",
        "Access, correction and deletion requests"
      ],
      "paragraphs": [
        [
          "يمكنك طلب الوصول إلى بياناتك أو تصحيحها أو الاستفسار عن تصديرها أو حذفها عبر support@prideidea.com أو الرقمين ‎+967 775 451 608 و‎+967 773 989 264. اذكر المؤسسة وبريد الحساب ونوع الطلب. قد نطلب معلومات إضافية للتحقق من الهوية والصلاحية.",
          "You can request access or correction, inquire about export, or request deletion through support@prideidea.com or +967 775 451 608 and +967 773 989 264. Include the organization, account email and request type. Additional information may be needed to verify identity and authority."
        ],
        [
          "نستهدف تنفيذ طلبات الحذف من البيئة التشغيلية خلال 24 ساعة بعد اكتمال التحقق وتحديد النطاق. تتطلب البيانات في النسخ الاحتياطية أو لدى الجهات الخارجية معالجة بحسب بيئتها، وقد تختلف المدة عند وجود حاجة تقنية أو التزام قانوني؛ وتُوضح هذه الحالات عند متابعة الطلب. تجد خطوات الطلب في صفحة «حذف البيانات».",
          "We aim to execute deletion requests in the operational environment within 24 hours after verification and scope confirmation. Data in backups or with external providers requires handling appropriate to those environments. Technical needs or legal obligations may affect timing; these cases are explained during request follow-up. The Data deletion page provides instructions."
        ],
        [
          "إذا كنت عميلًا لمؤسسة تستخدم داري، يمكنك تقديم طلبك إلى المؤسسة التي تدير المحادثة، أو التواصل معنا لتحديد الجهة المسؤولة عن معالجته. لا ترسل كلمات مرور أو رموز وصول أو محادثات كاملة في طلبك الأولي.",
          "If you are a customer of an organization using DarAI, submit your request to the organization managing the conversation or contact us to identify the party responsible for handling it. Do not include passwords, access tokens or complete conversations in your initial request."
        ]
      ]
    },
    {
      "title": [
        "حماية البيانات",
        "Data protection"
      ],
      "paragraphs": [
        [
          "تشمل الضوابط المطبقة المصادقة والصلاحيات حسب الدور والفصل المنطقي بين بيانات المؤسسات والمراقبة التشغيلية. يتحدد نطاق التشفير والنسخ الاحتياطية وضوابط الوصول بحسب بيئة الخدمة. لا ندّعي شهادات أمنية مستقلة أو حماية مطلقة من جميع المخاطر.",
          "Controls include authentication, role-based permissions, logical separation of organizational data and operational monitoring. Encryption, backup and access-control coverage depends on the service environment. We do not claim independent security certifications or absolute protection from all risks."
        ]
      ]
    },
    {
      "title": [
        "تفضيلات الموقع والروابط الخارجية",
        "Website preferences and external links"
      ],
      "paragraphs": [
        [
          "تظهر لغة الصفحة في عنوانها، ويستخدم الموقع تخزينًا محليًا على جهازك لتذكر المظهر النهاري أو الليلي. عند فتح روابط واتساب أو أي خدمة خارجية، تُطبّق سياسات تلك الجهة على استخدامك لخدمتها.",
          "Each language has its own page URL. The website uses local storage on your device to remember light or dark appearance. When you open WhatsApp or other external links, the external provider’s policies apply to your use of its service."
        ]
      ]
    },
    {
      "title": [
        "تحديث السياسة والتواصل",
        "Policy updates and contact"
      ],
      "paragraphs": [
        [
          "نحدّث هذه السياسة عند تغيير الخدمة أو طريقة معالجة المعلومات، ويظهر تاريخ التحديث في أعلى الصفحة. للاستفسارات المتعلقة بالخصوصية، تواصل معنا عبر الوسائل الموضحة أدناه. عنوان التواصل: شارع حدة، جولة الكميم، أمام دبي للألعاب، صنعاء.",
          "This policy is updated when the service or information-processing practices change. The update date appears at the top of the page. Use the contact details below for privacy inquiries. Contact location: Hadda Street, Al-Kumaim Roundabout, opposite Dubai Games, Sana'a."
        ]
      ]
    }
  ]
},
  "terms": {
  "title": [
    "شروط الخدمة",
    "Terms of service"
  ],
  "description": [
    "شروط استخدام موقع برايد آيديا ومنصة داري، ومسؤوليات المؤسسة ومزود الخدمة، والاشتراكات والتكاملات والبيانات والدعم.",
    "Terms for using the PRIDEA website and DarAI, and the responsibilities of customers and the provider."
  ],
  "sections": [
    {
      "title": [
        "مزود الخدمة ونطاق الشروط",
        "Provider and scope"
      ],
      "paragraphs": [
        [
          "تُقدَّم خدمات الموقع ومنصة داري بواسطة برايد آيديا لأنظمة الذكاء الاصطناعي (PRIDEA)، سجل تجاري رقم 1009422 وقيد اسم تجاري رقم 20006300 بتاريخ 28 ديسمبر 2024، صادر من مكتب أمانة العاصمة في الجمهورية اليمنية. تنظم هذه الشروط الاستخدام العام للموقع والمنصة؛ وتُحدّد اتفاقية العميل أو العرض المقبول نطاق الاشتراك والخدمات والأسعار والترتيبات الخاصة.",
          "PRIDEA operates under the registered Arabic trade name «برايد آيديا لأنظمة الذكاء الاصطناعي», commercial register no. 1009422 and trade-name registration no. 20006300, dated December 28, 2024 and issued by the Capital Secretariat office in the Republic of Yemen. These terms govern general use of the website and DarAI. The customer agreement or accepted proposal defines subscription scope, services, pricing and specific arrangements."
        ],
        [
          "عند الاشتراك أو استخدام المنصة بصفتك ممثلًا لمؤسسة، يجب أن تكون مخولًا بذلك وأن تطّلع على الشروط والسياسة المطبقتين على خدمتك. عند تعارض شروط تجارية عامة مع اتفاقية مكتوبة تخص العميل، تُطبّق الاتفاقية على نطاق الخدمات التي تنظمها.",
          "When subscribing or using the platform for an organization, you must have authority to do so and review the terms and policy applicable to your service. If general commercial terms conflict with a written customer agreement, that agreement applies to the services it governs."
        ]
      ]
    },
    {
      "title": [
        "الحسابات والصلاحيات",
        "Accounts and permissions"
      ],
      "paragraphs": [
        [
          "تلتزم المؤسسة بصحة بيانات الحساب، وحماية بيانات الدخول، وتحديد صلاحيات مستخدميها ومراجعتها. ويجب إبلاغنا عن الاستخدام غير المصرح به فور اكتشافه. لا يجوز مشاركة بيانات الدخول بما يتيح للغير الوصول دون تفويض.",
          "Organizations must keep account information accurate, protect credentials and assign and review user permissions. Report unauthorized use when discovered. Credentials must not be shared in a way that permits unauthorized access."
        ]
      ]
    },
    {
      "title": [
        "الاستخدام المقبول",
        "Acceptable use"
      ],
      "paragraphs": [
        [
          "يجب استخدام الخدمة لأغراض مشروعة وضمن الصلاحيات الممنوحة. يُحظر الوصول إلى بيانات الغير دون تفويض، أو إرسال رسائل احتيالية أو مزعجة، أو توزيع محتوى مخالف لحقوق الآخرين، أو محاولة تعطيل الأنظمة أو تجاوز ضوابط الوصول.",
          "Use must be lawful and within granted permissions. Unauthorized access to other parties’ data, fraudulent or unsolicited messaging, distribution of content infringing others’ rights, system disruption and circumvention of access controls are prohibited."
        ]
      ]
    },
    {
      "title": [
        "بيانات المؤسسة ومسؤولياتها",
        "Customer data and responsibilities"
      ],
      "paragraphs": [
        [
          "تحتفظ المؤسسة بحقوقها في البيانات والمحتوى الذي توفره. وتتحمل مسؤولية امتلاك الحقوق والموافقات والتفويضات اللازمة لإدخال البيانات وربط القنوات والتواصل مع عملائها. تُعالج البيانات لتقديم الوظائف المتفق عليها وفق سياسة الخصوصية وتعليمات المؤسسة في اتفاقية الخدمة.",
          "Organizations retain their rights in data and content they supply. They are responsible for the rights, consent and authority required to submit data, connect channels and contact customers. Data is processed to deliver agreed functions under the privacy policy and organizational instructions in the service agreement."
        ]
      ]
    },
    {
      "title": [
        "القنوات وتكاملات Meta وواتساب",
        "Channels, Meta and WhatsApp integrations"
      ],
      "paragraphs": [
        [
          "يتطلب ربط القنوات تفويضًا صحيحًا من صاحب الحساب، وتخضع المراسلة لشروط وسياسات مزود القناة. تتحمل المؤسسة مسؤولية موافقات المستلمين واحترام طلبات إيقاف التواصل والقوالب والقواعد المطبقة على حسابها. توفر التكاملات يعتمد على حالة الحساب والصلاحيات والإعداد الفني للخدمة.",
          "Channel connections require valid authorization from the account owner. Messaging is subject to the channel provider’s terms and policies. Organizations are responsible for recipient consent, honoring opt-out requests and complying with applicable templates and account rules. Integration availability depends on account status, permissions and technical configuration."
        ],
        [
          "في واتساب للأعمال، يجب الحصول على موافقة المستلم واحترام طلبات إيقاف التواصل. تتطلب الرسائل التي تبدأها المؤسسة والقوالب خارج نافذة خدمة العملاء اتباع قواعد واتساب الحالية. وعند استخدام الردود الآلية يجب توفير طريق واضح للتواصل البشري. لا يجوز طلب أرقام بطاقات الدفع أو الحسابات المالية أو وثائق الهوية كاملة عبر المحادثة.",
          "WhatsApp Business use requires recipient opt-in and respect for opt-out requests. Business-initiated messages and templates outside the customer-service window must follow current WhatsApp rules. Automated replies must provide a clear path to human support. Do not request full payment-card, financial-account or identity-document numbers in chat."
        ],
        [
          "لا تعني الإشارة إلى Meta أو واتساب أو استخدام شعارات القنوات أن PRIDEA معتمدة أو مدعومة من هذه الجهات. وقد يؤثر تعليق الحساب أو تغيير واجهات الخدمات الخارجية في الوظائف المتاحة.",
          "References to Meta or WhatsApp or use of channel marks do not imply that PRIDEA is endorsed or certified by those providers. Account suspension or changes to external APIs can affect available functions."
        ]
      ]
    },
    {
      "title": [
        "الذكاء الاصطناعي والمراجعة البشرية",
        "AI and human review"
      ],
      "paragraphs": [
        [
          "تتيح الخدمة نماذج محلية وتكاملات مع Google وOpenAI بحسب الإعداد. قد تكون المخرجات غير دقيقة أو غير ملائمة للسياق، وتتحمل المؤسسة مسؤولية مراجعتها قبل الاعتماد عليها، خصوصًا في القرارات الحساسة. يجب فهم مسار معالجة المحتوى قبل تفعيل الوظائف على بيانات حساسة.",
          "The service offers local models and Google and OpenAI integrations depending on configuration. Outputs may be inaccurate or unsuitable for the context. Organizations must review them before relying on them, particularly for sensitive decisions. Understand the content-processing flow before enabling functions on sensitive data."
        ]
      ]
    },
    {
      "title": [
        "الاشتراك والفوترة",
        "Subscriptions and billing"
      ],
      "paragraphs": [
        [
          "تحدد الأسعار ودورة الفوترة والتجديد والإلغاء والاسترداد، إن وجد، في العرض أو الاتفاقية المقبولة. وقد تُفرض رسوم منفصلة للقنوات أو خدمات الذكاء الاصطناعي بحسب إعداد الحساب. يجب توضيح الجهة المسؤولة عن كل رسم قبل الاشتراك.",
          "Pricing, billing cycles, renewal, cancellation and any refunds are defined in the accepted proposal or agreement. Channels or AI services may incur separate fees depending on account configuration. Responsibility for each charge should be clarified before subscribing."
        ]
      ]
    },
    {
      "title": [
        "توفر الخدمة والدعم",
        "Availability and support"
      ],
      "paragraphs": [
        [
          "نقدّم الدعم عبر وسائل التواصل المنشورة. تحدد اتفاقية العميل ساعات الدعم ومستوى الخدمة إن كانا جزءًا من الاشتراك. وقد تتأثر الخدمة بالصيانة أو انقطاع مزودي الاستضافة أو القنوات الخارجية؛ ولا تمثل هذه الصفحة ضمانًا بتوفر الخدمة دون انقطاع.",
          "Support is available through the published contact methods. Customer agreements define support hours and service levels where included in the subscription. Maintenance or hosting and external-channel outages can affect availability. This page does not guarantee uninterrupted service."
        ]
      ]
    },
    {
      "title": [
        "الإيقاف والإنهاء والبيانات",
        "Suspension, termination and data"
      ],
      "paragraphs": [
        [
          "يمكن إيقاف الوظائف المتأثرة عند إساءة الاستخدام أو وجود خطر أمني أو تعليق من مزود قناة، وفق الاتفاقية والالتزامات المطبقة. ويُعالج إنهاء الاشتراك والمبالغ المستحقة وفق اتفاقية العميل. يمكن طلب تصدير البيانات المتاح أو حذفها باستخدام صفحة «حذف البيانات».",
          "Affected functions may be suspended for misuse, security risks or channel-provider suspension, under the agreement and applicable obligations. Subscription termination and outstanding charges are handled under the customer agreement. Available data exports and deletion can be requested through the Data deletion page."
        ],
        [
          "تعطيل قناة لا يساوي حذف المحادثات السابقة، وحذف الحساب من واجهة الإدارة لا يُعد تأكيدًا بمحو البيانات من جميع الأنظمة والنسخ. يستهدف تنفيذ طلب الحذف من البيئة التشغيلية خلال 24 ساعة بعد التحقق وتحديد النطاق، مع معالجة النسخ والبيانات لدى الجهات الخارجية بحسب حالتها.",
          "Disabling a channel is separate from deleting historical conversations. Removing an account in the administration interface does not confirm erasure from all systems and backups. Operational deletion is targeted within 24 hours after verification and scope confirmation, with backups and external-provider data handled according to their circumstances."
        ]
      ]
    },
    {
      "title": [
        "الملكية والمسؤولية",
        "Ownership and responsibility"
      ],
      "paragraphs": [
        [
          "لا يمنح استخدام الخدمة ملكية المنصة أو برمجياتها أو علاماتها، ولا يغيّر حقوق المؤسسة في بياناتها. تحدد الاتفاقية مسؤوليات الأطراف وحدودها وفق القوانين المطبقة، دون استبعاد حقوق أو التزامات لا يجوز استبعادها قانونًا.",
          "Use of the service does not transfer ownership of the platform, software or marks, or change an organization’s rights in its data. The agreement defines each party’s responsibilities and limits under applicable law, without excluding rights or obligations that cannot lawfully be excluded."
        ]
      ]
    },
    {
      "title": [
        "الاستفسارات والتحديثات",
        "Questions and updates"
      ],
      "paragraphs": [
        [
          "يمكن التواصل مع PRIDEA لتوضيح الشروط أو معالجة خلاف يتعلق بالخدمة. تحدد الاتفاقية الموقعة، عند الحاجة، القانون الحاكم وآلية تسوية النزاعات. نعرض تحديثات هذه الشروط في الصفحة مع تاريخها، وتُعالج التغييرات التي تؤثر في اشتراك قائم وفق اتفاقيته.",
          "Contact PRIDEA to clarify these terms or address a service dispute. Where needed, the signed agreement specifies governing law and dispute resolution. Updates appear on this page with their date; changes affecting an existing subscription are handled under its agreement."
        ]
      ]
    }
  ]
},
  "data-deletion": {
  "title": [
    "طلبات حذف البيانات",
    "Data deletion requests"
  ],
  "description": [
    "خطوات تقديم طلب حذف بيانات داري، والتحقق من الهوية والصلاحية، ونطاق التنفيذ والنسخ الاحتياطية والمدة المستهدفة.",
    "How to request deletion of DarAI data, verify identity and authority, define scope, handle backups and understand target timing."
  ],
  "sections": [
    {
      "title": [
        "إرسال الطلب",
        "Submit a request"
      ],
      "paragraphs": [
        [
          "أرسل إلى support@prideidea.com رسالة بعنوان «طلب حذف بيانات داري»، أو تواصل عبر واتساب على ‎+967 775 451 608 أو ‎+967 773 989 264. اذكر اسم المؤسسة وبريد الحساب، وصفة مقدم الطلب، والبيانات أو الحسابات أو القنوات المطلوب حذف بياناتها. لا ترسل كلمات مرور أو رموز وصول أو صورة هوية في الرسالة الأولية.",
          "Email support@prideidea.com with the subject “DarAI data deletion request”, or contact us on WhatsApp at +967 775 451 608 or +967 773 989 264. Include the organization, account email, your authority and the data, accounts or channels covered by the request. Do not send passwords, access tokens or identity documents in the initial message."
        ]
      ]
    },
    {
      "title": [
        "التحقق من الهوية والصلاحية",
        "Verify identity and authority"
      ],
      "paragraphs": [
        [
          "قد نطلب التحقق من بريد الحساب أو تفويض مسؤول المؤسسة قبل التنفيذ. إذا كانت بياناتك ضمن محادثة مع مؤسسة تستخدم داري، تواصل مع تلك المؤسسة أو معنا لتحديد المسؤول عن الطلب. يقتصر التنفيذ على النطاق الذي يملك مقدم الطلب حق طلب حذفه.",
          "Verification of the account email or authorization from the organization administrator may be required before execution. If your data is in a conversation with an organization using DarAI, contact that organization or us to identify who should handle the request. Execution is limited to data the requester is authorized to have deleted."
        ]
      ]
    },
    {
      "title": [
        "نطاق الحذف والمدة المستهدفة",
        "Deletion scope and target timing"
      ],
      "paragraphs": [
        [
          "يُنفّذ الحذف بطلب المستخدم ولا توجد سياسة موحّدة لحذف المحادثات تلقائيًا. بعد اكتمال التحقق وتحديد النطاق، نستهدف تنفيذ الحذف من البيئة التشغيلية خلال 24 ساعة. قد يشمل الطلب بيانات الحساب أو جهات الاتصال أو الرسائل أو الوسائط أو مستندات المعرفة بحسب صلاحية مقدم الطلب والبيئة المعنية.",
          "Deletion is request-based; there is no uniform automatic conversation-deletion policy. After verification and scope confirmation, we aim to execute operational deletion within 24 hours. A request may cover account information, contacts, messages, media or knowledge documents depending on authority and the relevant environment."
        ],
        [
          "إذا استلزم الطلب عملًا تقنيًا إضافيًا أو تعلّق ببيانات لدى جهة خارجية أو خضع لالتزام قانوني، تُوضّح حدود التنفيذ والمدة عند متابعة الطلب. لا يعني فتح رابط البريد أو واتساب أن الطلب أُرسل أو أن الحذف اكتمل.",
          "If a request requires additional technical work, involves external-provider data or is subject to a legal obligation, execution limits and timing are explained during follow-up. Opening an email or WhatsApp link does not mean that the request was sent or deletion completed."
        ]
      ]
    },
    {
      "title": [
        "النسخ الاحتياطية والسجلات",
        "Backups and logs"
      ],
      "paragraphs": [
        [
          "تُنشأ نسخ احتياطية دورية، عادةً يوميًا. مهلة الحذف المستهدفة للبيئة التشغيلية لا تعني محو كل نسخة احتياطية خلال المهلة نفسها. يتحدد التعامل مع النسخ والسجلات والبيانات التي يجب الاحتفاظ بها بحسب بيئة الخدمة ونطاق الطلب، ويجب توضيحه عند معالجة الطلب.",
          "Periodic backups are made, usually daily. The target for operational deletion does not mean that every backup is erased within the same period. Handling of backups, logs and records that must be retained depends on the service environment and request scope and must be explained when processing the request."
        ]
      ]
    },
    {
      "title": [
        "فصل القنوات والاستضافة المحلية",
        "Channel disconnection and local deployment"
      ],
      "paragraphs": [
        [
          "فصل واتساب أو أي قناة أخرى يوقف استخدامها بحسب الإعداد، ولا يحذف تلقائيًا الرسائل السابقة أو النسخ الاحتياطية. عند طلب الحذف، وضّح أيضًا إن كنت تطلب إزالة بيانات الربط. في الاستضافة داخل المؤسسة، يُنسّق التنفيذ مع المسؤول المخول عن بيئتها.",
          "Disconnecting WhatsApp or another channel stops its use according to configuration; it does not automatically delete historical messages or backups. State whether the request also covers connection data. For deployment within an organization, execution is coordinated with its authorized environment administrator."
        ]
      ]
    }
  ]
},
  security: {
    title: ["الأمان وحماية البيانات", "Security and data protection"], description: ["نظرة واضحة على المصادقة والصلاحيات وفصل المؤسسات والمراقبة والنسخ الاحتياطية والتشفير ضمن منصة داري.", "A clear overview of authentication, permissions, tenant separation, monitoring, backups and encryption across the DarAI platform."],
    sections: [
      { title: ["المصادقة والتحكم في الوصول", "Authentication and access controls"], paragraphs: [["تتحكم المصادقة والأدوار والصلاحيات في الوصول إلى وظائف المنصة، وتشمل صلاحيات لبعض العمليات مثل تصدير البيانات. لا يعني ذلك وجود تدقيق أمني مستقل لنظام الصلاحيات.", "Authentication, roles and permissions control access to platform functions, including permissions for operations such as data export. This does not imply an independent security audit of the permission system."]] },
      { title: ["فصل المؤسسات", "Tenant separation"], paragraphs: [["تستخدم داري عزلًا منطقيًا لبيانات المؤسسات بواسطة معرف المؤسسة داخل النظام متعدد المستأجرين. هذا وصف للفصل المنطقي، وليس ادعاءً بوجود بنية أو تخزين مادي مستقل لكل عميل.", "DarAI uses logical tenant separation through organization identifiers in its multi-tenant system. This describes logical separation, not dedicated physical infrastructure or storage for each customer."]] },
      { title: ["المراقبة والسجلات", "Monitoring and logs"], paragraphs: [["تستخدم المنصة أنظمة مراقبة وتتبّع وتنبيهات لمتابعة صحة النظام وأدائه والأحداث التشغيلية. السجلات التشغيلية لا تعني وجود سجل تدقيق شامل أو غير قابل للتعديل لكل عملية.", "The platform uses monitoring, tracing and alerts to observe system health, performance and operational events. Operational logs do not imply a comprehensive or immutable audit trail for every operation."]] },
      { title: ["النسخ الاحتياطية", "Backups"], paragraphs: [["تُنشأ نسخ احتياطية دورية، عادةً يوميًا، ويتحدد نطاقها بحسب بيئة النشر. تشمل التغطية الحالية أجزاء من البيانات مثل MongoDB وRedis، ولا تشمل بالضرورة جميع المخازن والملفات. تُحدد ترتيبات الاحتفاظ والاستعادة المناسبة لكل مؤسسة في اتفاقية الخدمة؛ ولا تتضمن هذه الصفحة ضمانًا شاملًا للتعافي من الكوارث.", "Periodic backups are made, usually daily, with scope determined by the deployment environment. Current coverage includes parts of the data such as MongoDB and Redis and does not necessarily include every data store and file. Retention and restoration arrangements for each organization are defined in its service agreement. This page does not provide a comprehensive disaster recovery guarantee."]] },
      { title: ["التشفير ونطاق الضمانات", "Encryption and scope of assurances"], paragraphs: [["توجد نقاط اتصال خارجية تستخدم HTTPS، بينما لا يشمل TLS كل الاتصالات الداخلية. التشفير الشامل عند التخزين غير مثبت، بما فيه أرشيفات النسخ الاحتياطية. لا ندعي شهادات ISO 27001 أو SOC 2 أو اختبارات اختراق مستقلة دون إثبات.", "External endpoints use HTTPS, while TLS does not cover every internal connection. Comprehensive encryption at rest, including backup archives, is not established. ISO 27001 or SOC 2 certifications and independent penetration tests are not claimed without evidence."]] },
      { title: ["الإبلاغ عن مشكلة أمنية", "Reporting a security concern"], paragraphs: [["تواصل مع PRIDEA بوصف مختصر للمشكلة ومعلومات تساعد على تحديدها، دون إرسال أسرار أو بيانات عملاء. توجد مراقبة وتنبيهات، ويجري استكمال إجراء مكتوب ومعتمد للاستجابة للحوادث.", "Contact PRIDEA with a short description and information useful for locating the concern, without sending secrets or customer data. Monitoring and alerts exist; a written, approved incident response procedure is being completed."]] },
    ],
  },
  support: {
    title: ["الدعم والتواصل", "Support and contact"], description: ["تواصل مع فريق برايد آيديا للحصول على دعم داري والتكاملات والاشتراكات والفوترة وطلبات الخصوصية والأمان.", "Contact the Pride Idea team for DarAI, integration, subscription, billing, privacy and security support."],
    sections: [
      { title: ["الدعم الفني", "Technical support"], paragraphs: [["اذكر اسم المؤسسة والوظيفة المتأثرة ووقت حدوث المشكلة والخطوات التي سبقتها. أرفق لقطة بعد إخفاء البيانات الشخصية وأسرار الوصول. يمكن استخدام البريد أو الهاتف أو صفحة التواصل، كما تتوفر إجابات عامة في الأسئلة الشائعة.", "Include the organization, affected feature, time of occurrence and preceding steps. Screenshots should hide personal information and access secrets. Use email, phone or the contact page; general answers are also available in the FAQ."]] },
      { title: ["الاشتراك والفوترة", "Subscriptions and billing"], paragraphs: [["للاستفسار عن الاشتراك أو الرسوم، اذكر مرجع العرض أو الاتفاقية إن وجد. تحدد رسوم داري في العرض المعتمد، وقد تختلف طريقة فوترة رسوم Meta بحسب إعداد حساب واتساب.", "For subscription or fee inquiries, include a proposal or agreement reference if available. DarAI fees are defined in the approved proposal, and Meta billing can vary with the WhatsApp account configuration."]] },
      { title: ["الخصوصية والأمان", "Privacy and security"], paragraphs: [["استخدم البريد أو أحد رقمي التواصل لطلبات الخصوصية أو الإبلاغ عن مشكلة أمنية. لا ترسل كلمات مرور أو رموز وصول أو محادثات كاملة. تُوضح صفحة حذف البيانات خطوات الطلب وهدف التنفيذ خلال 24 ساعة بعد التحقق وتحديد النطاق، مع بيان التعامل مع النسخ الاحتياطية والجهات الخارجية. تعتمد مواعيد الدعم الفني الأخرى على اتفاقية الخدمة.", "Use email or either contact number for privacy requests or security concerns. Do not send passwords, access tokens or complete conversations. The Data deletion page explains the request process and the 24-hour operational target after verification and scope confirmation, including backup and external-provider handling. Other technical support timelines depend on the service agreement."]] },
    ],
  },
  whatsapp: {
    title: ["واتساب للأعمال مع داري", "WhatsApp Business with DarAI"], description: ["إدارة محادثات المؤسسة عبر واتساب، مع توضيح الربط الحالي والمسار المستهدف.", "Manage organizational WhatsApp conversations with a clear distinction between current connection and the intended flow."],
    sections: [
      { title: ["حالة التكامل", "Integration status"], paragraphs: [["يوجد تكامل فعلي مع واتساب في داري. الربط عبر نافذة Meta الرسمية باستخدام Embedded Signup هو المسار المستهدف وقيد التجهيز؛ ولا تعرض هذه الصفحة الخدمة باعتبارها متاحة أو معتمدة من Meta حاليًا.", "DarAI has an existing WhatsApp integration. Connection through Meta's official Embedded Signup flow is the intended approach and is being prepared. This page does not represent that flow as currently available or approved by Meta."]] },
      { title: ["مسار الربط المستهدف", "Intended connection flow"], paragraphs: [["من إعدادات داري يختار مسؤول المؤسسة القنوات ثم واتساب ثم ربط WhatsApp Business. تفتح نافذة Meta ليختار حساب الأعمال وحساب واتساب والرقم ويكمل إجراءات التحقق والتفويض المطلوبة. بعد نجاح الربط يحتفظ داري بمعرفات الحساب والرقم وحالة التفويض اللازمة للخدمة.", "An organizational administrator selects Channels, WhatsApp and Connect WhatsApp Business in DarAI settings. A Meta window allows selection of business assets and phone number and completion of required verification and authorization. After connection, DarAI stores the account and phone identifiers and authorization state required for the service."]] },
      { title: ["ملكية الحساب والتفويض", "Account ownership and authorization"], paragraphs: [["النموذج المستهدف أن يحتفظ العميل بملكية Meta Business Portfolio وحساب WhatsApp Business ورقمه، ويفوض داري بالصلاحيات اللازمة لخدمته. يجب تأكيد إعداد كل حساب قبل الاعتماد النهائي، ولا يحتاج العميل إلى مشاركة كلمات مروره مع PRIDEA لإكمال نافذة Meta.", "The intended model is for customers to retain ownership of their Meta Business Portfolio, WhatsApp Business Account and number and authorize DarAI to provide the service. Each account configuration must be confirmed before final approval. Customers should not share their passwords with PRIDEA to complete Meta's flow."]] },
      { title: ["الصلاحيات والبيانات", "Permissions and data"], paragraphs: [["يحتاج الربط إلى صلاحيات تتوافق مع الوظائف المفعلة، مثل التعامل مع حساب واتساب وإعداداته وإرسال واستقبال الرسائل ومتابعة حالاتها. يجب اعتماد الصلاحيات الدقيقة حسب التنفيذ ومراجعة التطبيق. قد تعالج داري بيانات الاتصال ومحتوى الرسائل والوسائط والمعرفات والبيانات الوصفية، وقد ترسل وظائف AI سياقًا ذا صلة إلى مزوديها كما توضح الخصوصية.", "Permissions must match enabled functions, such as working with WhatsApp account settings, sending and receiving messages and tracking statuses. Exact permissions must be approved against implementation and app review. DarAI may process contacts, message content, media, identifiers and metadata. AI features may send relevant context to their providers as explained in the privacy policy."]] },
      { title: ["الفصل وحذف البيانات", "Disconnection and deletion"], paragraphs: [["تعطيل القناة الحالي لا يثبت سحب جميع صلاحيات Meta أو إزالة التوكنات والاشتراكات أو حذف المحادثات السابقة. يجري تجهيز فصل التفويض بصورة أشمل. طلب حذف البيانات منفصل عن تعطيل القناة، وتوضح صفحة حذف البيانات الحدود الحالية.", "Current channel disabling does not establish revocation of all Meta permissions, removal of tokens and subscriptions or deletion of historical conversations. More complete authorization removal is being prepared. Data deletion is separate from channel disabling; the data deletion page explains current limitations."]] },
      { title: ["الرسوم ومسؤولية المراسلة", "Charges and messaging responsibilities"], paragraphs: [["رسوم اشتراك داري تحدد في العرض أو الاتفاقية. قد تفوتر رسوم WhatsApp أو Meta بصورة منفصلة حسب إعداد الحساب. يجب أن تملك المؤسسة الموافقات اللازمة للتواصل وأن تلتزم بسياسات واتساب والقوالب والقواعد المطبقة على حالتها.", "DarAI subscription fees are defined in the proposal or agreement. WhatsApp or Meta charges may be billed separately depending on account configuration. Organizations must obtain required consent and comply with applicable WhatsApp policies, templates and messaging rules."]] },
    ],
  },
};
