/* =====================================================================
   CVs and Jobs V2 : LANGUES (Français / English / العربية) + sens RTL
   =====================================================================
   Ce bloc s'ajoute APRÈS le module Artisans (v2-artisans.js). Il ne réécrit rien :
   il traduit l'affichage à la volée quand on choisit la langue dans le menu FR / AR / EN
   de la barre (fonction V1 setLang, enveloppée ici).

   PÉRIMÈTRE : barre + pied de page, page Artisans (liste, filtres, carte, fiche, espace
   artisan et fenêtres de modification), choix du profil à l'inscription, inscription artisan
   et autres profils, connexion. Les autres pages (Candidats, Offres, Freelancers) ne sont
   traduites que pour la barre, le pied de page et les filtres communs.
   L'espace d'administration et l'espace annonceur ont déjà leur propre sélecteur FR / EN / AR.

   PRINCIPE
     - Les textes sont des ÉQUIVALENTS d'usage, pas des traductions mot à mot
       (ex. « Gouvernorat » = المدينة, « Délégation » = المنطقة, « Artisans » = Tradespeople).
     - FR = textes d'origine (rien n'est modifié dans le code V1 / V2).
     - AR : affichage de droite à gauche (html[dir=rtl]) ; téléphones, e-mails, chiffres et
       carte restent de gauche à droite.
     - Les contenus saisis par les utilisateurs (noms, présentations, savoir-faire, avis, noms de
       sociétés) ne sont pas traduits : en production ils viennent de la base tels qu'écrits.
       Dans la maquette, les fiches de démonstration sont traduites (section DEMO) pour la présentation.

   SOMMAIRE
     1. Dictionnaire FR | EN | AR  (UI, métiers, badges, lieux, démo)
     2. Règles pour les textes à chiffres (« 41 ans », « 3 avis », dates…)
     3. Moteur : traduction des nœuds texte / attributs, suivi des changements du DOM
     4. Bascule de langue, sens RTL, branchement sur setLang

   POUR AJOUTER UN TEXTE : une ligne « français | anglais | arabe » dans RAW_UI.
   BACKEND : une langue par utilisateur (champ langue du profil) ; textes d'interface dans des
   fichiers de traduction (fr.json, en.json, ar.json) à la place des tables ci-dessous.
   ===================================================================== */
(function(){
"use strict";

/* ---------------------------------------------------------------------
   1. DICTIONNAIRE
   --------------------------------------------------------------------- */
const RAW_UI=`
Candidats|Candidates|المرشحون
Offres d’emploi|Jobs|عروض الشغل
Freelancers|Freelancers|المستقلون
Artisans|Tradespeople|الحرفيون
Artisans (nouveau)|Tradespeople (new)|الحرفيون (جديد)
Nouveau|New|جديد
NEW|NEW|جديد
Se connecter|Log in|تسجيل الدخول
S’inscrire|Sign up|إنشاء حساب
Connexion|Log in|الدخول
Mon compte|My account|حسابي
Menu|Menu|القائمة
Rechercher|Search|بحث
Plombier, électricien, peintre…|Plumber, electrician, painter…|سبّاك، كهربائي، نقّاش…
Rechercher un artisan|Search for a tradesperson|ابحث عن حرفي
Rechercher un artisan : plombier, électricien, peintre…|Search for a tradesperson: plumber, electrician, painter…|ابحث عن حرفي: سبّاك، كهربائي، نقّاش…
Rechercher un talent, une compétence…|Search for a talent or skill…|ابحث عن كفاءة أو مهارة…
Talent, compétence…|Talent, skill…|كفاءة، مهارة…
Que savez-vous faire ? ex. fuite d’eau, carrelage, gâteau…|What can you do? e.g. water leak, tiling, cake…|ماذا تتقن؟ مثال: تسرّب مياه، تبليط، حلويات…
Rechercher un savoir-faire|Search for a skill|ابحث عن مهارة
Changer de pays|Change country|تغيير البلد
Cliquez pour changer de pays|Click to change country|اضغط لتغيير البلد
Publicité|Advertisement|إعلان
Filtres|Filters|الفلاتر
Réinitialiser|Reset|إعادة الضبط
Réinitialiser les filtres|Reset filters|إعادة ضبط التصفية
Ville|City|المدينة
Métier|Trade|المهنة
Gouvernorat|Governorate|المدينة
Délégation|Delegation|المنطقة
Quartier|District|الحي
Secteur|Sector|القطاع
Pays|Country|البلد
Années d’expérience|Years of experience|سنوات الخبرة
Type de contrat|Contract type|نوع العقد
Mode de travail|Work mode|نمط العمل
Badges|Badges|الشارات
Compétences|Skills|المهارات
Tous les métiers|All trades|كل المهن
Filtrer par métier|Filter by trade|التصفية حسب المهنة
Métier :|Trade:|المهنة:
Choisir|Select|اختر
Choisir dans la liste|Select from the list|اختر من القائمة
Là où les talents rencontrent les opportunités, et où les entreprises trouvent leurs équipes.|Where talent meets opportunity, and companies find their teams.|حيث تلتقي الكفاءات بالفرص، وتجد الشركات فرقها.
À propos|About|عن المنصة
Qui sommes-nous ?|Who we are|من نحن؟
Comment ça marche ?|How it works|كيف تعمل المنصة؟
Nous contacter|Contact us|اتصل بنا
Pour les candidats|For candidates|للمرشحين
Trouver un job|Find a job|ابحث عن عمل
Créer un profil|Create a profile|أنشئ ملفك
Pour les entreprises|For companies|للشركات
Rechercher un talent|Find talent|ابحث عن كفاءة
Pour les artisans|For tradespeople|للحرفيين
Trouver un artisan|Find a tradesperson|ابحث عن حرفي
Je suis artisan, je m’inscris|I’m a tradesperson, sign me up|أنا حرفي، أريد التسجيل
Pour les freelancers|For freelancers|للمستقلين
Trouver des missions|Find projects|ابحث عن مهام
Créer un profil freelance|Create a freelancer profile|أنشئ ملفك كمستقل
Suivez-nous|Follow us|تابعنا
© 2026 CVs and Jobs. Tous droits réservés.|© 2026 CVs and Jobs. All rights reserved.|© 2026 CVs and Jobs. جميع الحقوق محفوظة.
Conditions d’utilisation|Terms of use|شروط الاستخدام
Politique de confidentialité|Privacy policy|سياسة الخصوصية
Mentions légales|Legal notice|الإشعارات القانونية
Vous cherchez un emploi ?|Looking for a job?|هل تبحث عن عمل؟
Créez votre profil et laissez les recruteurs vous trouver.|Create your profile and let recruiters find you.|أنشئ ملفك ودع المشغّلين يجدونك.
Vous êtes artisan ?|Are you a tradesperson?|هل أنت حرفي؟
Créez votre profil gratuit en 2 minutes. Les clients de votre ville vous trouvent et vous appellent.|Create your free profile in 2 minutes. Customers in your area find you and call you.|أنشئ ملفك المجاني في دقيقتين. حرفاء منطقتك يجدونك ويتصلون بك.
Voir mon profil|View my profile|عرض ملفي
Complétez-le pour recevoir plus d’appels.|Complete it to get more calls.|أكمله لتحصل على مكالمات أكثر.
Voir plus|Show more|عرض المزيد
Réduire|Show less|إخفاء
Fermer|Close|إغلاق
Retour|Back|رجوع
← Retour|← Back|→ رجوع
Annuler|Cancel|إلغاء
← Annuler|← Cancel|→ إلغاء
Enregistrer|Save|حفظ
Continuer|Continue|متابعة
Supprimer|Delete|حذف
Modifier|Edit|تعديل
Confirmation|Confirmation|تأكيد
facultatif|optional|اختياري
Afficher|Show|إظهار
Masquer|Hide|إخفاء
Afficher le mot de passe|Show password|إظهار كلمة السر
Masquer le mot de passe|Hide password|إخفاء كلمة السر
Copié|Copied|تم النسخ
Aucun résultat pour «|No results for “|لا نتائج لـ «
Autour de moi|Near me|بالقرب مني
Autour de moi : voir les artisans sur la carte|Near me: see tradespeople on the map|بالقرب مني: شاهد الحرفيين على الخريطة
Pas encore d’avis|No reviews yet|لا توجد تقييمات بعد
Aucun avis pour le moment.|No reviews yet.|لا توجد تقييمات حاليًا.
Voir les avis|See reviews|عرض التقييمات
Voir sur la carte|View on map|عرض على الخريطة
Localiser sur la carte|Show on map|تحديد الموقع على الخريطة
Itinéraire en voiture|Driving directions|المسار بالسيارة
🚗 Itinéraire en voiture|🚗 Driving directions|🚗 المسار بالسيارة
Itinéraire|Directions|المسار
Localisation :|Location:|الموقع:
À propos de moi|About me|نبذة عني
Ce que je sais faire|What I can do|ما أتقنه
Expériences|Experience|الخبرات
Expériences professionnelles|Work experience|الخبرات المهنية
Du plus récent au plus ancien|Most recent first|من الأحدث إلى الأقدم
En poste|Current|على رأس العمل
Galerie de réalisations|Gallery of work|معرض الأعمال
Contacter cet artisan|Contact this tradesperson|تواصل مع هذا الحرفي
Appelez-moi directement pour discuter de votre besoin ou demander un devis.|Call me directly to discuss what you need or to ask for a quote.|اتصل بي مباشرة لمناقشة حاجتك أو طلب عرض سعر.
Téléphone|Phone|الهاتف
WhatsApp|WhatsApp|واتساب
Écrire sur WhatsApp|Message on WhatsApp|راسلني على واتساب
C’est le seul moyen de me contacter.|This is the only way to reach me.|هذه هي الطريقة الوحيدة للتواصل معي.
Non communiqué|Not provided|غير متوفر
Avis clients|Customer reviews|تقييمات الحرفاء
Ajouter votre avis|Add your review|أضف تقييمك
Votre note|Your rating|تقييمك
Client|Customer|حريف
Avis publié|Review published|تم نشر التقييم
Avis supprimé|Review deleted|تم حذف التقييم
Plombier, électricien, peintre…|Plumber, electrician, painter…|سبّاك، كهربائي، نقّاش…
Votre profil|Your profile|ملفك الشخصي
C’est exactement ce que voient vos clients.|This is exactly what your customers see.|هذا بالضبط ما يراه حرفاؤك.
Modifier mon profil|Edit my profile|تعديل ملفي
Mode modification|Edit mode|وضع التعديل
Touchez « Modifier » sur chaque section. Vos clients verront les changements après l’enregistrement.|Tap “Edit” on each section. Your customers will see the changes after you save.|اضغط على «تعديل» في كل قسم. سيرى حرفاؤك التغييرات بعد الحفظ.
+ Badge|+ Badge|+ شارة
+ Ajouter|+ Add|+ إضافة
+ Ajouter une expérience|+ Add experience|+ إضافة خبرة
+ Nouveau dossier|+ New folder|+ مجلد جديد
Nouveau dossier|New folder|مجلد جديد
4 dossiers au maximum, 8 photos par dossier.|Up to 4 folders, 8 photos per folder.|4 مجلدات كحدّ أقصى، و8 صور في كل مجلد.
Modifier mon numéro|Change my number|تغيير رقمي
Afficher mon numéro au public|Show my number publicly|إظهار رقمي للعموم
Activé : votre numéro est visible par tous les visiteurs.|On: your number is visible to all visitors.|مفعّل: رقمك ظاهر لجميع الزوار.
Désactivé : le public voit « Non communiqué ».|Off: the public sees “Not provided”.|معطّل: يرى العموم «غير متوفر».
Désactivé : le public voit « Non communiqué » à la place du numéro.|Off: the public sees “Not provided” instead of the number.|معطّل: يرى العموم «غير متوفر» بدل الرقم.
Modifications en cours|Unsaved changes|تعديلات قيد الإنجاز
Enregistrer les modifications|Save changes|حفظ التعديلات
Changer la photo de profil|Change profile photo|تغيير صورة الملف
Changer la photo|Change photo|تغيير الصورة
Modifier ma localisation|Edit my location|تعديل موقعي
Modifier ma présentation|Edit my introduction|تعديل نبذتي
Ajouter un savoir-faire|Add a skill|إضافة مهارة
Modifications enregistrées|Changes saved|تم حفظ التعديلات
Voici l’aperçu, tel que le voient vos clients.|Here is the preview, as your customers see it.|هذه المعاينة كما يراها حرفاؤك.
Profil mis à jour|Profile updated|تم تحديث الملف
Photo de profil|Profile photo|صورة الملف
Choisir une photo|Choose a photo|اختيار صورة
Supprimer la photo|Delete photo|حذف الصورة
Ce numéro est aussi mon WhatsApp|This number is also my WhatsApp|هذا الرقم هو أيضًا رقم الواتساب الخاص بي
Numéro actuel :|Current number:|الرقم الحالي:
WhatsApp activé sur votre fiche|WhatsApp enabled on your profile|تم تفعيل واتساب في ملفك
WhatsApp retiré de votre fiche|WhatsApp removed from your profile|تم إزالة واتساب من ملفك
C’est déjà votre numéro actuel. Saisissez un autre numéro.|This is already your current number. Enter a different one.|هذا هو رقمك الحالي. أدخل رقمًا آخر.
Choisissez d’abord un gouvernorat.|Choose a governorate first.|اختر المدينة أولاً.
Choisissez un seul gouvernorat.|Choose only one governorate.|اختر مدينة واحدة فقط.
Tous les gouvernorats|All governorates|كل المدن
Toutes les délégations|All delegations|كل المناطق
Filtrer par gouvernorat|Filter by governorate|التصفية حسب المدينة
Filtrer par délégation|Filter by delegation|التصفية حسب المنطقة
Appeler|Call|اتصال
Profil|Profile|الملف
Remplacer la photo|Replace photo|استبدال الصورة
Photo supprimée|Photo removed|تم حذف الصورة
Une photo de vous, bien éclairée, inspire confiance aux clients.|A clear, well-lit photo of you builds customer trust.|صورة واضحة ومضاءة جيدًا لك تبعث الثقة لدى الحرفاء.
Ma localisation|My location|موقعي
Lieu de votre activité (atelier, garage, local…). Les clients proches vous trouvent grâce à cette position.|Where you work (workshop, garage, premises…). Nearby customers find you through this position.|مكان عملك (ورشة، مرآب، محلّ…). يجدك الحرفاء القريبون بفضل هذا الموقع.
Utiliser ma position|Use my location|استخدام موقعي
Utiliser ma position actuelle|Use my current location|استخدام موقعي الحالي
Placer sur la carte|Place on map|تحديد على الخريطة
Position enregistrée ✓|Location saved ✓|تم حفظ الموقع ✓
✓ Position enregistrée|✓ Location saved|✓ تم حفظ الموقع
Aucune position : vous n’apparaissez pas sur la carte.|No location: you won’t appear on the map.|لا يوجد موقع: لن تظهر على الخريطة.
Position non partagée : vous n’apparaîtrez pas sur la carte.|Location not shared: you won’t appear on the map.|الموقع غير مشارك: لن تظهر على الخريطة.
Recherche de votre position…|Finding your location…|جارٍ تحديد موقعك…
Impossible de vous localiser. Placez le repère sur la carte.|We couldn’t find you. Place the pin on the map.|تعذّر تحديد موقعك. ضع العلامة على الخريطة.
Touchez la carte pour placer votre repère, puis déplacez-le si besoin.|Tap the map to place your pin, then drag it if needed.|المس الخريطة لوضع العلامة، ثم حرّكها عند الحاجة.
Retirer|Remove|إزالة
Mes badges|My badges|شاراتي
0 / 6 sélectionnés|0 / 6 selected|0 / 6 محددة
Badges mis à jour|Badges updated|تم تحديث الشارات
Présentez-vous en quelques lignes|Introduce yourself in a few lines|عرّف بنفسك في بضعة أسطر
Votre métier, vos années d’expérience, les zones où vous intervenez…|Your trade, your years of experience, the areas where you work…|مهنتك، سنوات خبرتك، المناطق التي تعمل بها…
Écrivez au moins 20 caractères.|Write at least 20 characters.|اكتب 20 حرفًا على الأقل.
Présentation mise à jour|Introduction updated|تم تحديث النبذة
Présentation|Introduction|النبذة
Ajouter une expérience|Add experience|إضافة خبرة
Nom de la société|Company name|اسم الشركة
Début|Start|البداية
Fin|End|النهاية
J’y travaille actuellement|I currently work here|أعمل بها حاليًا
Mois de début|Start month|شهر البداية
Année de début|Start year|سنة البداية
Mois de fin|End month|شهر النهاية
Année de fin|End year|سنة النهاية
Indiquez le nom de la société.|Enter the company name.|أدخل اسم الشركة.
Choisissez le mois et l’année de début.|Choose the start month and year.|اختر شهر وسنة البداية.
Choisissez la date de fin ou cochez « J’y travaille actuellement ».|Choose the end date or tick “I currently work here”.|اختر تاريخ النهاية أو حدّد «أعمل بها حاليًا».
La date de début ne peut pas être dans le futur.|The start date can’t be in the future.|لا يمكن أن يكون تاريخ البداية في المستقبل.
La date de fin ne peut pas être dans le futur.|The end date can’t be in the future.|لا يمكن أن يكون تاريخ النهاية في المستقبل.
La date de fin doit être après la date de début.|The end date must be after the start date.|يجب أن يكون تاريخ النهاية بعد تاريخ البداية.
Expérience ajoutée|Experience added|تمت إضافة الخبرة
Expérience modifiée|Experience updated|تم تعديل الخبرة
Expérience supprimée|Experience deleted|تم حذف الخبرة
Nom du dossier|Folder name|اسم المجلد
Créer le dossier|Create folder|إنشاء المجلد
Vous pourrez ensuite y ajouter jusqu’à 8 photos. La première sert de miniature.|You can then add up to 8 photos. The first one is used as the thumbnail.|يمكنك بعد ذلك إضافة حتى 8 صور. تُستخدم الأولى كصورة مصغّرة.
Donnez un nom à votre dossier (2 lettres minimum).|Give your folder a name (2 letters minimum).|أعطِ مجلدك اسمًا (حرفان على الأقل).
Un dossier porte déjà ce nom|A folder already has this name|يوجد مجلد بهذا الاسم
Un dossier porte déjà ce nom.|A folder already has this name.|يوجد مجلد بهذا الاسم.
Dossier supprimé|Folder deleted|تم حذف المجلد
Ajoutez vos réalisations pour convaincre vos futurs clients.|Add your work to win over future customers.|أضف أعمالك لإقناع حرفائك المستقبليين.
Photo ajoutée|Photo added|تمت إضافة الصورة
Photo mise à jour|Photo updated|تم تحديث الصورة
Pour votre sécurité, nous envoyons un code par SMS afin de vérifier que ce numéro est bien le vôtre. L’ancien numéro reste affiché jusqu’à la vérification.|For your security, we send an SMS code to check that this number is yours. Your old number stays displayed until it is verified.|لأمانك، نرسل رمزًا عبر رسالة قصيرة للتأكد من أن هذا الرقم يخصّك. يبقى الرقم القديم ظاهرًا إلى حين التحقق.
Nouveau numéro de téléphone|New phone number|رقم الهاتف الجديد
Nouveau numéro|New number|الرقم الجديد
Un code SMS vous sera envoyé.|You’ll get a code by SMS.|سيصلك رمز عبر رسالة قصيرة.
Connexion par téléphone|Sign in with your phone|تسجيل الدخول بالهاتف
Être rappelé|Get a call back|اطلب مكالمة
Votre numéro|Your number|رقمك
Indiquez votre prénom.|Enter your first name.|أدخل اسمك.
Me rappeler|Call me back|اتصلوا بي
C’est aussi mon WhatsApp|It’s also my WhatsApp|هذا رقمي على واتساب أيضًا
WhatsApp activé|WhatsApp on|تم تفعيل واتساب
WhatsApp retiré|WhatsApp off|تمت إزالة واتساب
Numéro mis à jour|Number updated|تم تحديث الرقم
Envoyer le code|Send code|إرسال الرمز
C’est déjà votre numéro actuel.|This is already your current number.|هذا هو رقمك الحالي بالفعل.
Numéro vérifié et mis à jour|Number verified and updated|تم التحقق من الرقم وتحديثه
Indicatif du pays :|Country code:|مفتاح البلد:
Choisir l’indicatif du pays|Choose the country code|اختر مفتاح البلد
Numéro de téléphone, sans l’indicatif|Phone number, without country code|رقم الهاتف دون المفتاح
Localisation mise à jour|Location updated|تم تحديث الموقع
Modifications annulées|Changes cancelled|تم إلغاء التعديلات
Dossier|Folder|مجلد
Photos de réalisations|Work photos|صور الأعمال
+ Photo|+ Photo|+ صورة
+ Présentation|+ Introduction|+ نبذة
+ Une expérience|+ An experience|+ خبرة
+ Photos de réalisations|+ Work photos|+ صور الأعمال
Votre profil est en ligne|Your profile is live|ملفك متاح الآن على المنصة
Présentez-vous en quelques lignes pour rassurer vos futurs clients.|Introduce yourself in a few lines to reassure future customers.|عرّف بنفسك في بضعة أسطر لطمأنة حرفائك المستقبليين.
Ajoutez ce que vous savez faire : les clients vous trouvent grâce à ces mots.|Add what you can do: customers find you through these words.|أضف ما تتقنه: يجدك الحرفاء من خلال هذه الكلمات.
Ajoutez les sociétés pour lesquelles vous avez travaillé et la période.|Add the companies you worked for and the period.|أضف الشركات التي اشتغلت بها والفترة.
Aucune recommandation pour le moment.|No recommendations yet.|لا توجد توصيات حاليًا.
Ce que vous savez faire (séparez par des virgules)|What you can do (separate with commas)|ما تتقنه (افصل بينها بفواصل)
Description|Description|الوصف
Mon profil|My profile|ملفي
Paramètres|Settings|الإعدادات
Se déconnecter|Log out|تسجيل الخروج
Connexion avec Google…|Signing in with Google…|جارٍ الدخول عبر Google…
Connecté avec Google|Signed in with Google|تم الدخول عبر Google
Connecté avec Google (maquette)|Signed in with Google (mockup)|تم الدخول عبر Google (نموذج)
Connecté en tant qu’artisan (maquette)|Signed in as a tradesperson (mockup)|تم الدخول بصفة حرفي (نموذج)
Artisans à proximité|Tradespeople nearby|الحرفيون القريبون
Replier les filtres|Collapse filters|طيّ التصفية
Rechercher une zone : ville, quartier…|Search an area: city, district…|ابحث عن منطقة: مدينة، حي…
Rechercher une zone|Search an area|ابحث عن منطقة
Rue, quartier, ville ou délégation…|Street, area, city or delegation…|شارع، حي، مدينة أو منطقة…
Rue, ville…|Street, city…|شارع، مدينة…
Rechercher une rue, un quartier, une ville ou une délégation|Search for a street, area, city or delegation|ابحث عن شارع أو حي أو مدينة أو منطقة
Recherche en cours…|Searching…|جارٍ البحث…
Pas de connexion internet : seules les villes sont proposées.|No internet connection: only cities are suggested.|لا يوجد اتصال بالإنترنت: تُقترح المدن فقط.
La recherche ne répond pas. Réessayez dans un instant.|Search is not responding. Please try again shortly.|البحث لا يستجيب. أعد المحاولة بعد قليل.
Aucun résultat trouvé.|No results found.|لم يتم العثور على نتائج.
Tapez au moins 3 lettres.|Type at least 3 letters.|اكتب 3 أحرف على الأقل.
Effacer l’itinéraire|Clear route|مسح المسار
Fermer la carte|Close map|إغلاق الخريطة
Ma position|My location|موقعي
Rayon : activez « Ma position »|Radius: turn on “My location”|النطاق: فعّل «موقعي»
Rayon|Radius|النطاق
Cliquer pour afficher la carte de profil|Click to show the profile card|اضغط لعرض بطاقة الملف
Calculer l’itinéraire en voiture|Get driving directions|احسب المسار بالسيارة
Voir le profil de|View the profile of|عرض ملف
Aucun artisan dans cette zone. Changez de métier ou élargissez le rayon.|No tradespeople in this area. Change the trade or widen the radius.|لا يوجد حرفيون في هذه المنطقة. غيّر المهنة أو وسّع النطاق.
Veuillez autoriser l’accès à votre position pour calculer l’itinéraire.|Please allow access to your location to calculate the route.|يرجى السماح بالوصول إلى موقعك لحساب المسار.
Impossible de trouver un itinéraire routier vers cet artisan.|We couldn’t find a driving route to this tradesperson.|تعذّر إيجاد مسار بالسيارة إلى هذا الحرفي.
Erreur de connexion au service d’itinéraire.|Connection error with the route service.|خطأ في الاتصال بخدمة المسارات.
La géolocalisation n’est pas supportée par votre navigateur.|Your browser doesn’t support geolocation.|متصفحك لا يدعم تحديد الموقع.
Position non disponible (accès GPS refusé ou désactivé).|Location unavailable (GPS access denied or turned off).|الموقع غير متاح (تم رفض الوصول إلى GPS أو تعطيله).
La carte n’a pas pu être chargée. Vérifiez votre connexion internet puis réessayez.|The map couldn’t be loaded. Check your internet connection and try again.|تعذّر تحميل الخريطة. تحقّق من اتصالك بالإنترنت ثم أعد المحاولة.
La carte n’a pas pu être chargée. Vérifiez votre connexion.|The map couldn’t be loaded. Check your connection.|تعذّر تحميل الخريطة. تحقّق من اتصالك.
Ce navigateur ne peut pas afficher la carte (WebGL désactivé). Essayez Chrome ou Safari à jour.|This browser can’t display the map (WebGL turned off). Try an up-to-date Chrome or Safari.|لا يمكن لهذا المتصفح عرض الخريطة (WebGL معطّل). جرّب Chrome أو Safari محدّثًا.
Le fond de carte ne s’affiche pas. Vérifiez la connexion internet, puis ouvrez le site dans Chrome ou Safari (pas dans un aperçu WhatsApp, Drive ou e-mail).|The map background isn’t showing. Check your internet connection, then open the site in Chrome or Safari (not in a WhatsApp, Drive or email preview).|لا تظهر خلفية الخريطة. تحقّق من الاتصال بالإنترنت ثم افتح الموقع في Chrome أو Safari (وليس في معاينة واتساب أو Drive أو البريد).
Localisation non disponible sur cet appareil|Location isn’t available on this device|تحديد الموقع غير متاح على هذا الجهاز
Localisation indisponible sur cet appareil.|Location isn’t available on this device.|تحديد الموقع غير متاح على هذا الجهاز.
Localisation refusée. Placez le repère sur la carte, ou ne partagez pas votre position.|Location denied. Place the pin on the map, or don’t share your location.|تم رفض تحديد الموقع. ضع العلامة على الخريطة أو لا تشارك موقعك.
Position indisponible pour le moment|Location unavailable right now|الموقع غير متاح حاليًا
(maquette : numéro fictif)|(mockup: fictitious number)|(نموذج: رقم وهمي)
Être rappelé par un conseiller|Get a call back from an advisor|اطلب أن يتصل بك مستشار
Un conseiller vous appelle et crée votre profil avec vous. C’est gratuit.|An advisor calls you and builds your profile with you. It’s free.|يتصل بك مستشار وينشئ ملفك معك. الخدمة مجانية.
Votre prénom|Your first name|اسمك الأول
Votre téléphone|Your phone|هاتفك
Merci ! Un conseiller vous rappelle sous 24 h (maquette).|Thank you! An advisor will call you back within 24 hours (mockup).|شكرًا! سيتصل بك مستشار في ظرف 24 ساعة (نموذج).
Déjà dans votre liste|Already in your list|موجود بالفعل في قائمتك
Recherche|Search|بحث
`;
const RAW_ACCOUNT=`
Bienvenue sur CVs and Jobs|Welcome to CVs and Jobs|مرحبًا بك في CVs and Jobs
Choisissez comment vous souhaitez utiliser la plateforme|Choose how you want to use the platform|اختر كيف تريد استخدام المنصة
Je suis un candidat|I’m a candidate|أنا باحث عن عمل
Trouvez des opportunités d’emploi et échangez avec les entreprises.|Find job opportunities and connect with companies.|اعثر على فرص عمل وتواصل مع الشركات.
Continuer en tant que candidat|Continue as a candidate|المتابعة كباحث عن عمل
Je suis freelance|I’m a freelancer|أنا مستقل
Présentez vos compétences et échangez avec vos clients.|Showcase your skills and connect with your clients.|اعرض مهاراتك وتواصل مع حرفائك.
Continuer en tant que freelance|Continue as a freelancer|المتابعة كمستقل
Je suis une entreprise|I’m a company|أنا شركة
Publiez vos offres d’emploi et trouvez les bons talents.|Post your job offers and find the right talent.|انشر عروض الشغل واعثر على الكفاءات المناسبة.
Continuer en tant qu’entreprise|Continue as a company|المتابعة كشركة
Je suis artisan|I’m a tradesperson|أنا حرفي
Inscrivez-vous par téléphone et recevez des demandes de clients.|Sign up with your phone and receive requests from customers.|سجّل برقم هاتفك واستقبل طلبات الحرفاء.
Continuer en tant qu’artisan|Continue as a tradesperson|المتابعة كحرفي
Déjà inscrit ?|Already registered?|لديك حساب بالفعل؟
Peut-être plus tard|Maybe later|ربما لاحقًا
← Changer de profil|← Change profile|→ تغيير الملف
Créez votre compte candidat|Create your candidate account|أنشئ حسابك كباحث عن عمل
Gratuit. Créez votre CV et postulez aux offres en un clic.|Free. Build your CV and apply to jobs in one click.|مجاني. أنشئ سيرتك الذاتية وترشّح للعروض بنقرة واحدة.
Créez votre compte freelance|Create your freelancer account|أنشئ حسابك كمستقل
Gratuit. Présentez vos services et trouvez des missions.|Free. Present your services and find projects.|مجاني. اعرض خدماتك واعثر على مهام.
Créez votre compte entreprise|Create your company account|أنشئ حساب شركتك
Gratuit. Publiez vos offres et trouvez les bons talents.|Free. Post your offers and find the right talent.|مجاني. انشر عروضك واعثر على الكفاءات المناسبة.
Créez votre profil artisan|Create your tradesperson profile|أنشئ ملفك كحرفي
Gratuit. Vos futurs clients vous trouvent et vous appellent.|Free. Your future customers find you and call you.|مجاني. يجدك حرفاؤك المستقبليون ويتصلون بك.
Continuer avec Google|Continue with Google|المتابعة عبر Google
Continuer avec Facebook|Continue with Facebook|المتابعة عبر Facebook
Continuer avec le téléphone|Continue with phone|المتابعة برقم الهاتف
ou avec votre e-mail|or with your email|أو عبر بريدك الإلكتروني
Adresse e-mail|Email address|البريد الإلكتروني
E-mail professionnel|Work email|البريد الإلكتروني المهني
E-mail|Email|البريد الإلكتروني
Étape 1 sur 2|Step 1 of 2|الخطوة 1 من 2
Définissez votre mot de passe|Set your password|حدّد كلمة السر
Pour sécuriser votre compte|To secure your account|لتأمين حسابك
Mot de passe|Password|كلمة السر
6 caractères minimum|At least 6 characters|6 أحرف على الأقل
Confirmer le mot de passe|Confirm password|تأكيد كلمة السر
Répétez le mot de passe|Repeat the password|أعد كتابة كلمة السر
Plus il est long et varié, plus il est sûr.|The longer and more varied it is, the safer it is.|كلما كانت أطول وأكثر تنوّعًا كانت أكثر أمانًا.
Très faible|Very weak|ضعيفة جدًا
Faible|Weak|ضعيفة
Moyen|Fair|متوسطة
Bon|Good|جيدة
Excellent|Excellent|ممتازة
← Modifier l’e-mail|← Edit email|→ تعديل البريد
Saisissez un mot de passe.|Enter a password.|أدخل كلمة السر.
Saisissez une adresse e-mail valide.|Enter a valid email address.|أدخل بريدًا إلكترونيًا صالحًا.
Adresse e-mail invalide (exemple : nom@domaine.com).|Invalid email address (example: name@domain.com).|بريد إلكتروني غير صالح (مثال: name@domain.com).
Le mot de passe doit comporter au moins 6 caractères.|The password must be at least 6 characters long.|يجب أن تتكوّن كلمة السر من 6 أحرف على الأقل.
8 caractères minimum, avec au moins une lettre et un chiffre.|At least 8 characters, with at least one letter and one number.|8 أحرف على الأقل، مع حرف ورقم على الأقل.
Confirmez votre mot de passe.|Confirm your password.|أكّد كلمة السر.
Les deux mots de passe ne correspondent pas.|The two passwords don’t match.|كلمتا السر غير متطابقتين.
Vos informations|Your details|معلوماتك
Elles apparaissent sur votre CV.|They appear on your CV.|ستظهر في سيرتك الذاتية.
Elles apparaissent sur votre profil freelance.|They appear on your freelancer profile.|ستظهر في ملفك كمستقل.
Votre entreprise|Your company|شركتك
Ces informations apparaissent sur vos offres.|This information appears on your offers.|ستظهر هذه المعلومات في عروضك.
Nom de l’entreprise|Company name|اسم الشركة
Prénom|First name|الاسم
Nom|Last name|اللقب
Saisissez votre prénom (lettres uniquement).|Enter your first name (letters only).|أدخل اسمك (أحرف فقط).
Compte Google connecté|Google account connected|تم ربط حساب Google
J’accepte les|I accept the|أوافق على
conditions d’utilisation|terms of use|شروط الاستخدام
et ses|and the|و
politique de confidentialité|privacy policy|سياسة الخصوصية
Merci d’accepter les conditions d’utilisation pour continuer.|Please accept the terms of use to continue.|يرجى الموافقة على شروط الاستخدام للمتابعة.
Créer mon compte|Create my account|إنشاء حسابي
Bienvenue !|Welcome!|مرحبًا بك!
est créé.|has been created.|تم إنشاؤه.
Créer mon CV|Create my CV|إنشاء سيرتي الذاتية
Compléter mon profil|Complete my profile|إكمال ملفي
Publier une offre|Post a job offer|نشر عرض شغل
Créez maintenant votre CV pour être visible des recruteurs.|Create your CV now to be visible to recruiters.|أنشئ سيرتك الذاتية الآن لتكون ظاهرًا للمشغّلين.
Complétez votre profil pour recevoir vos premières missions.|Complete your profile to receive your first projects.|أكمل ملفك لتتلقى أولى مهامك.
Publiez votre première offre et recevez des candidatures.|Post your first offer and receive applications.|انشر أول عرض لك وتلقَّ الترشحات.
Bienvenue ! Compte créé avec Google (maquette)|Welcome! Account created with Google (mockup)|مرحبًا بك! تم إنشاء الحساب عبر Google (نموذج)
Bienvenue ! Pensez à activer votre compte depuis votre e-mail (maquette)|Welcome! Remember to activate your account from your email (mockup)|مرحبًا بك! لا تنسَ تفعيل حسابك من بريدك الإلكتروني (نموذج)
Activez votre compte depuis votre adresse e-mail|Activate your account from your email|فعّل حسابك من بريدك الإلكتروني
Un e-mail de confirmation a été envoyé à|A confirmation email has been sent to|تم إرسال رسالة تأكيد إلى
. Cliquez sur le lien reçu pour valider votre compte.|. Click the link you received to confirm your account.|. اضغط على الرابط الذي وصلك لتأكيد حسابك.
E-mail d’activation envoyé à|Activation email sent to|تم إرسال رسالة التفعيل إلى
Connectez-vous pour accéder à votre compte.|Log in to access your account.|سجّل الدخول للوصول إلى حسابك.
Garder la session ouverte|Keep me signed in|ابقَ متصلًا
Mot de passe oublié ?|Forgot your password?|هل نسيت كلمة السر؟
Vous n’avez pas encore de compte ?|Don’t have an account yet?|ليس لديك حساب بعد؟
Créer un compte|Create an account|إنشاء حساب
Votre mot de passe|Your password|كلمة السر
vous@exemple.tn|you@example.com|you@example.com
vous@exemple.com|you@example.com|you@example.com
Un lien de réinitialisation sera envoyé par e-mail (maquette).|A reset link will be sent by email (mockup).|سيتم إرسال رابط إعادة التعيين بالبريد الإلكتروني (نموذج).
Connexion réussie|Signed in|تم تسجيل الدخول
Étape 2 sur 3|Step 2 of 3|الخطوة 2 من 3
Étape 3 sur 3|Step 3 of 3|الخطوة 3 من 3
Étape 1 sur 3|Step 1 of 3|الخطوة 1 من 3
Votre numéro de téléphone|Your phone number|رقم هاتفك
Nous vous envoyons un code par SMS pour vérifier votre numéro.|We’ll send you a code by SMS to verify your number.|نرسل لك رمزًا عبر رسالة قصيرة للتحقق من رقمك.
Vous vous connecterez avec votre numéro|You will sign in with your number|ستسجّل الدخول برقمك
et ce mot de passe.|and this password.|وكلمة السر هذه.
← Modifier le numéro|← Change number|→ تغيير الرقم
Mot de passe enregistré|Password saved|تم حفظ كلمة السر
Saisissez votre mot de passe.|Enter your password.|أدخل كلمة السر.
Nouveau mot de passe|New password|كلمة سر جديدة
Numéro :|Number:|الرقم:
Mot de passe oublié|Forgot password|نسيت كلمة السر
Saisissez votre numéro : vous recevrez un code par SMS pour choisir un nouveau mot de passe.|Enter your number: you’ll get a code by SMS to choose a new password.|أدخل رقمك: سيصلك رمز عبر رسالة قصيرة لاختيار كلمة سر جديدة.
Numéro de téléphone|Phone number|رقم الهاتف
Le drapeau est celui du pays choisi à votre arrivée sur le site. Vous pouvez le changer.|The flag is that of the country you chose when you arrived. You can change it.|العلم هو علم البلد الذي اخترته عند دخولك الموقع. يمكنك تغييره.
← Autre méthode|← Other method|→ طريقة أخرى
Recevoir le code|Get the code|استلام الرمز
Recevoir le code par SMS|Get the code by SMS|استلام الرمز عبر رسالة قصيرة
Modifier le numéro|Change number|تغيير الرقم
Numéro vérifié|Number verified|تم التحقق من الرقم
Vérifié|Verified|تم التحقق
Numéro vérifié. Cliquez sur « Continuer » pour passer à l’étape suivante.|Number verified. Click “Continue” to go to the next step.|تم التحقق من الرقم. اضغط على «متابعة» للانتقال إلى الخطوة التالية.
Numéro vérifié par SMS.|Number verified by SMS.|تم التحقق من الرقم عبر رسالة قصيرة.
Numéro vérifié à la création de votre compte.|Number verified when your account was created.|تم التحقق من الرقم عند إنشاء حسابك.
Choisissez l’indicatif, tapez votre numéro, puis vérifiez-le avec le code reçu par SMS.|Choose the country code, type your number, then verify it with the code sent by SMS.|اختر المفتاح واكتب رقمك ثم تحقّق منه بالرمز الذي سيصلك عبر رسالة قصيرة.
Choisissez l’indicatif de votre pays, puis tapez votre numéro sans l’indicatif.|Choose your country code, then type your number without the code.|اختر مفتاح بلدك ثم اكتب رقمك دون المفتاح.
Vérifiez votre numéro : cliquez sur « Recevoir le code par SMS ».|Verify your number: click “Get the code by SMS”.|تحقّق من رقمك: اضغط على «استلام الرمز عبر رسالة قصيرة».
Entrez le code reçu|Enter the code you received|أدخل الرمز الذي وصلك
Code à 4 chiffres envoyé par SMS au|4-digit code sent by SMS to|رمز من 4 أرقام أُرسل عبر رسالة قصيرة إلى
Code reçu par SMS|Code received by SMS|الرمز المستلم عبر رسالة قصيرة
Chiffre 1 sur 4|Digit 1 of 4|الرقم 1 من 4
Chiffre 2 sur 4|Digit 2 of 4|الرقم 2 من 4
Chiffre 3 sur 4|Digit 3 of 4|الرقم 3 من 4
Chiffre 4 sur 4|Digit 4 of 4|الرقم 4 من 4
Code à 4 chiffres|4-digit code|رمز من 4 أرقام
Démo : le code est|Demo: the code is|نموذج: الرمز هو
Code non reçu ?|Didn’t get the code?|لم يصلك الرمز؟
Renvoyer le code|Resend code|إعادة إرسال الرمز
Nouveau code envoyé (maquette : 1234)|New code sent (mockup: 1234)|تم إرسال رمز جديد (نموذج: 1234)
Code incorrect. Vérifiez le SMS reçu.|Incorrect code. Check the SMS you received.|الرمز غير صحيح. تحقّق من الرسالة التي وصلتك.
Saisissez les 4 chiffres reçus par SMS.|Enter the 4 digits you received by SMS.|أدخل الأرقام الأربعة التي وصلتك عبر رسالة قصيرة.
Modifier|Edit|تعديل
Où travaillez-vous ?|Where do you work?|أين تعمل؟
Les clients cherchent des artisans proches dans leur pays.|Customers look for tradespeople close to them in their country.|يبحث الحرفاء عن حرفيين قريبين منهم في بلدهم.
Pays (6 pays couverts)|Country (6 countries covered)|البلد (6 بلدان مشمولة)
Position de votre lieu de travail|Your work location|موقع مكان عملك
Atelier, garage ou local : les clients proches vous trouvent sur la carte.|Workshop, garage or premises: nearby customers find you on the map.|ورشة أو مرآب أو محلّ: يجدك الحرفاء القريبون على الخريطة.
Ville / région|City / region|المدينة / الجهة
Choisissez votre gouvernorat.|Choose your governorate.|اختر مدينتك.
Choisissez votre délégation.|Choose your delegation.|اختر منطقتك.
Choisissez votre ville.|Choose your city.|اختر مدينتك.
Choisissez votre quartier.|Choose your district.|اختر حيّك.
Parlez-nous de vous|Tell us about yourself|حدّثنا عن نفسك
Dernière étape : votre carte de profil est créée juste après.|Last step: your profile card is created right after.|الخطوة الأخيرة: تُنشأ بطاقة ملفك مباشرة بعدها.
Date de naissance|Date of birth|تاريخ الميلاد
Faites défiler chaque molette : jour, mois, année.|Scroll each wheel: day, month, year.|مرّر كل عجلة: اليوم، الشهر، السنة.
Jour|Day|اليوم
Mois|Month|الشهر
Année|Year|السنة
Votre métier|Your trade|مهنتك
Numéro affiché aux clients|Number shown to customers|الرقم الظاهر للحرفاء
Créer mon profil|Create my profile|إنشاء ملفي
Saisissez votre prénom et votre nom.|Enter your first and last name.|أدخل اسمك ولقبك.
Choisissez votre date de naissance.|Choose your date of birth.|اختر تاريخ ميلادك.
Vous devez avoir entre 16 et 80 ans pour créer un profil.|You must be between 16 and 80 to create a profile.|يجب أن يتراوح عمرك بين 16 و80 سنة لإنشاء ملف.
Saisissez vos années d’expérience.|Enter your years of experience.|أدخل سنوات خبرتك.
Choisissez votre métier.|Choose your trade.|اختر مهنتك.
ex. 12|e.g. 12|مثال: 12
Années d’expérience|Years of experience|سنوات الخبرة
`;

/* Métiers, badges, secteurs, contrats, pays, tranches d'expérience */
/* MÉTIERS ARTISANS : table de correspondance (clé stable | FR | EN | AR).
   La clé ne change jamais : c'est elle que le backend enregistre sur le profil (champ metier).
   Le libellé affiché est choisi selon la langue du site, partout (infobulle et fiche de la carte,
   liste, profil, filtres, inscription). Un métier saisi librement (absent de la table) reste tel quel.
   Accès développeur : window.V2LANG.metiers (la table) et window.V2LANG.metier(cléOuLibellé, "FR"|"EN"|"AR"). */
const METIERS=[
 ["plombier","Plombier","Plumber","سبّاك"],
 ["electricien","Électricien bâtiment","Building electrician","كهربائي مباني"],
 ["macon","Maçon","Mason","بنّاء"],
 ["menuisier","Menuisier","Carpenter","نجّار"],
 ["charpentier","Charpentier","Roof carpenter","نجّار هياكل خشبية"],
 ["peintre","Peintre en bâtiment","House painter","نقّاش مباني"],
 ["carreleur","Carreleur","Tiler","مبلّط"],
 ["jardinier","Jardinier","Gardener","بستاني"],
 ["traiteur","Traiteur","Caterer","مموّن حفلات"],
 ["patissier","Pâtissier","Pastry chef","حلواني"],
 ["mecanicien","Mécanicien","Mechanic","ميكانيكي"],
 ["soudeur","Soudeur","Welder","لحّام"],
 ["climaticien","Climaticien","HVAC technician","فنّي تكييف"],
 ["couturier","Couturier","Tailor","خيّاط"],
 ["autre","Autre","Other","أخرى"]
];
const RAW_MET=METIERS.map(m=>m.slice(1).join("|")).join("\n");
const RAW_REF=`
Artisan|Tradesperson|حرفي
Ponctuel|Punctual|دقيق في المواعيد
Devis gratuit|Free quote|عرض سعر مجاني
Chantier propre|Clean worksite|ورشة نظيفة
Intervention urgente|Urgent callouts|تدخّل عاجل
Disponible 7j/7|Available 7 days a week|متوفر 7 أيام على 7
Déplacement à domicile|Home visits|التنقل إلى المنزل
Travail garanti|Guaranteed work|عمل مضمون
Facture fournie|Invoice provided|فاتورة مقدَّمة
Matériel fourni|Materials supplied|المعدّات متوفرة
Paiement après travaux|Pay after the work|الدفع بعد إنجاز العمل
Réponse rapide|Fast reply|ردّ سريع
Diplômé ou certifié|Qualified or certified|حاصل على شهادة أو تكوين
Construction|Construction|البناء
Information Technology|Information Technology|تكنولوجيا المعلومات
Healthcare|Healthcare|الصحة
Finance and Banking|Finance and Banking|المالية والبنوك
Education|Education|التعليم
Manufacturing|Manufacturing|الصناعة
Retail and E-commerce|Retail and E-commerce|التجارة والتجارة الإلكترونية
Marketing and Advertising|Marketing and Advertising|التسويق والإعلان
Transport|Transport|النقل
Design|Design|التصميم
Ressources humaines|Human resources|الموارد البشرية
Média|Media|الإعلام
Télécommunications|Telecommunications|الاتصالات
CDI|Permanent contract|عقد غير محدد المدة
CDD|Fixed-term contract|عقد محدد المدة
Stage|Internship|تربص
CIVP|CIVP (work-experience contract)|عقد الإدماج في الحياة المهنية
Intérim|Temp work|عمل مؤقت
Saisonnier|Seasonal|موسمي
Al Karama|Al Karama|الكرامة
Temps plein|Full time|وقت كامل
Temps partiel|Part time|وقت جزئي
Sur site|On site|في عين المكان
Télétravail|Remote|عن بُعد
Hybride|Hybrid|هجين
Tunisie|Tunisia|تونس
Égypte|Egypt|مصر
Arabie saoudite|Saudi Arabia|المملكة العربية السعودية
Émirats arabes unis|United Arab Emirates|الإمارات العربية المتحدة
Qatar|Qatar|قطر
Syrie|Syria|سوريا
🇹🇳 Tunisie|🇹🇳 Tunisia|🇹🇳 تونس
🇪🇬 Égypte|🇪🇬 Egypt|🇪🇬 مصر
🇸🇦 Arabie saoudite|🇸🇦 Saudi Arabia|🇸🇦 المملكة العربية السعودية
🇦🇪 Émirats arabes unis|🇦🇪 United Arab Emirates|🇦🇪 الإمارات العربية المتحدة
🇶🇦 Qatar|🇶🇦 Qatar|🇶🇦 قطر
🇸🇾 Syrie|🇸🇾 Syria|🇸🇾 سوريا
Tunisia|Tunisia|تونس
Egypt|Egypt|مصر
Syria|Syria|سوريا
Saudi Arabia|Saudi Arabia|المملكة العربية السعودية
United Arab Emirates|United Arab Emirates|الإمارات العربية المتحدة
`;

/* Noms des artisans de démonstration : latin | arabe (le site affiche le nom arabe quand la langue est l'arabe).
   Les nouveaux artisans y sont ajoutés à l'inscription (V2LANG.addName). Anglais et français = lettres latines. */
const RAW_NAMES=`
Mohamed Ben Salah|محمد بن صالح
Fathi Jlassi|فتحي الجلاصي
Hédi Mansouri|الهادي المنصوري
Nadia Gharbi|نادية الغربي
Slim Dridi|سليم الدريدي
Yassine Trabelsi|ياسين الطرابلسي
Ali Mejri|علي المجري
Sonia Ben Amor|سنية بن عمر
Ahmed Hassan|أحمد حسن
Mahmoud El-Sayed|محمود السيد
Tariq Al-Otaibi|طارق العتيبي
Khalid Al-Ghamdi|خالد الغامدي
Rashid Al-Nuaimi|راشد النعيمي
Mansoor Al-Blooshi|منصور البلوشي
Jassim Al-Kuwari|جاسم الكواري
Bassam Al-Homsi|بسام الحمصي
Kais Trabelsi|قيس الطرابلسي
Bilel Riahi|بلال الرياحي
Monia Khemiri|منية الخميري
Adel Hammami|عادل الحمامي
Sofiene Ayari|سفيان العياري
Lassaad Bouazizi|لسعد بوعزيزي
Marwa Zoghlami|مروى الزغلامي
Walid Sassi|وليد الساسي
Houssem Belhaj|حسام بالحاج
Nabil Chahed|نبيل الشاهد
Farouk Mathlouthi|فاروق المثلوثي
Habib Cherif|الحبيب الشريف
Anis Guediche|أنيس القديش
Riadh Ben Mahmoud|رياض بن محمود
Chaker Oueslati|شاكر الوسلاتي
Lotfi Dhaouadi|لطفي الضاوي
Samia Guellouz|سامية قلوز
Tahar Snoussi|الطاهر السنوسي
Foued Mabrouk|فؤاد مبروك
Khadija Ben Salem|خديجة بن سالم
Zouhair Ammar|زهير عمار
Mourad Zaibi|مراد الزايبي
Hedi Jelassi|الهادي الجلاصي
Sabri Ferchichi|صبري الفرشيشي
Anouar Ben Hassine|أنور بن حسين
Belhassen Gharbi|بلحسن الغربي
Moez Driss|معز إدريس
Tarek Jerbi|طارق الجربي
Imen Khemiri|إيمان الخميري
`;

/* Lieux : français | arabe  (anglais = français sans accents, sauf EN_PL ci-dessous) */
const RAW_PL=`
Ariana|أريانة
Béja|باجة
Ben Arous|بن عروس
Bizerte|بنزرت
Gabès|قابس
Gafsa|قفصة
Jendouba|جندوبة
Kairouan|القيروان
Kasserine|القصرين
Kébili|قبلي
Kef|الكاف
Mahdia|المهدية
Manouba|منوبة
Médenine|مدنين
Monastir|المنستير
Nabeul|نابل
Sfax|صفاقس
Sidi Bouzid|سيدي بوزيد
Siliana|سليانة
Sousse|سوسة
Tataouine|تطاوين
Tozeur|توزر
Tunis|تونس
Zaghouan|زغوان
Djerba|جربة
Ennasr|النصر
Hammamet|الحمامات
La Marsa|المرسى
Midoun|ميدون
Mégrine|مقرين
Menzel Temime|منزل تميم
Le Kef|الكاف
Gammarth|قمرت
Carthage|قرطاج
Skanes|الاسكانس
Kantaoui|القنطاوي
Radès|رادس
Le Caire|القاهرة
Alexandrie|الإسكندرية
Gizeh|الجيزة
Louxor|الأقصر
Assouan|أسوان
Port-Saïd|بورسعيد
Mansourah|المنصورة
Tanta|طنطا
Charm el-Cheikh|شرم الشيخ
Hurghada|الغردقة
Riyad|الرياض
Djeddah|جدة
La Mecque|مكة المكرمة
Médine|المدينة المنورة
Dammam|الدمام
Khobar|الخبر
Tabouk|تبوك
Abha|أبها
Dubaï|دبي
Abou Dabi|أبوظبي
Charjah|الشارقة
Ajman|عجمان
Ras el-Khaïmah|رأس الخيمة
Fujairah|الفجيرة
Al Ain|العين
Doha|الدوحة
Al Rayyan|الريان
Al Wakrah|الوكرة
Al Khor|الخور
Umm Salal|أم صلال
Damas|دمشق
Alep|حلب
Homs|حمص
Lattaquié|اللاذقية
Hama|حماة
Tartous|طرطوس
`;
/* Délégations de Tunisie (liste DLG du module Artisans) */
const RAW_DLG=`
Ariana Ville|أريانة المدينة
La Soukra|سكرة
Raoued|رواد
Kalâat el-Andalous|قلعة الأندلس
Sidi Thabet|سيدي ثابت
Ettadhamen|التضامن
Mnihla|المنيهلة
Béja Nord|باجة الشمالية
Béja Sud|باجة الجنوبية
Amdoun|عمدون
Nefza|نفزة
Téboursouk|تبرسق
Tibar|تيبار
Testour|تستور
Goubellat|قبلاط
Medjez el-Bab|مجاز الباب
Ben Arous|بن عروس
Nouvelle Médina|المدينة الجديدة
El Mourouj|المروج
Hammam Lif|حمام الأنف
Hammam Chott|حمام الشط
Bou Mhel el-Bassatine|بوملّ البساتين
Ezzahra|الزهراء
Radès|رادس
Mégrine|مقرين
Mohamedia|المحمدية
Fouchana|فوشانة
Mornag|مرناق
Bizerte Nord|بنزرت الشمالية
Bizerte Sud|بنزرت الجنوبية
Zarzouna|زرزونة
Menzel Jemil|منزل جميل
Menzel Bourguiba|منزل بورقيبة
Tinja|تينجة
Utique|أوتيك
Ghezala|غزالة
Mateur|ماطر
Joumine|جومين
Sejnane|سجنان
Ras Jebel|راس الجبل
El Alia|العالية
Ghar el-Melh|غار الملح
Gabès Médina|قابس المدينة
Gabès Ouest|قابس الغربية
Gabès Sud|قابس الجنوبية
Ghannouch|غنوش
El Hamma|الحامة
Matmata|مطماطة
Nouvelle Matmata|مطماطة الجديدة
Mareth|مارث
Menzel El Habib|منزل الحبيب
Métouia|المطوية
Gafsa Nord|قفصة الشمالية
Gafsa Sud|قفصة الجنوبية
Sidi Aïch|سيدي عيش
El Ksar|القصر
Oum El Araies|أم العرائس
Redeyef|الرديف
Métlaoui|المتلوي
Mdhilla|المظيلة
El Guettar|القطار
Belkhir|بلخير
Sned|السند
Jendouba|جندوبة
Jendouba Nord|جندوبة الشمالية
Bou Salem|بوسالم
Tabarka|طبرقة
Aïn Draham|عين دراهم
Fernana|فرنانة
Ghardimaou|غار الدماء
Oued Meliz|وادي مليز
Balta-Bou Aouane|بلطة بوعوان
Kairouan Nord|القيروان الشمالية
Kairouan Sud|القيروان الجنوبية
Echbika|الشبيكة
Sbikha|السبيخة
Haffouz|حفوز
Hajeb El Ayoun|حاجب العيون
Nasrallah|نصر الله
Chrarda|الشراردة
Bouhajla|بوحجلة
Oueslatia|الوسلاتية
El Alâa|العلا
Aïn Djeloula|عين جلولة
Menzel Mehiri|منزل المهيري
Kasserine Nord|القصرين الشمالية
Kasserine Sud|القصرين الجنوبية
Ezzouhour|الزهور
Hassi El Ferid|حاسي الفريد
Sbeïtla|سبيطلة
Sbiba|سبيبة
Djedeliane|جدليان
El Ayoun|العيون
Thala|تالة
Hidra|حيدرة
Foussana|فوسانة
Fériana|فريانة
Majel Bel Abbès|ماجل بلعباس
Kébili Nord|قبلي الشمالية
Kébili Sud|قبلي الجنوبية
Douz Nord|دوز الشمالية
Douz Sud|دوز الجنوبية
Faouar|فوار
Souk Lahad|سوق الأحد
Kef Est|الكاف الشرقية
Kef Ouest|الكاف الغربية
Nebeur|نبر
Sakiet Sidi Youssef|ساقية سيدي يوسف
Tajerouine|تاجروين
Kalâat Senan|قلعة سنان
Kalâat Khasba|قلعة خصبة
Djerissa|الجريصة
El Ksour|القصور
Dahmani|الدهماني
Sers|السرس
Mahdia|المهدية
Bou Merdes|بومرداس
Ouled Chamekh|أولاد الشامخ
Chorbane|الشربان
Hebira|هبيرة
Essouassi|السواسي
El Djem|الجم
Chebba|الشابة
Melloulèche|ملولش
Sidi Alouane|سيدي علوان
Ksour Essef|قصور الساف
Manouba|منوبة
Den Den|دندن
Douar Hicher|دوار هيشر
Oued Ellil|وادي الليل
Mornaguia|المرناقية
Borj El Amri|برج العامري
Djedeida|الجديدة
Tebourba|طبربة
El Battan|البطان
Médenine Nord|مدنين الشمالية
Médenine Sud|مدنين الجنوبية
Beni Khedache|بني خداش
Ben Gardane|بن قردان
Zarzis|جرجيس
Djerba Houmt Souk|جربة حومة السوق
Djerba Midoun|جربة ميدون
Djerba Ajim|جربة أجيم
Sidi Makhlouf|سيدي مخلوف
Monastir|المنستير
Ouerdanine|ورقانين
Sahline|الساحلين
Zéramdine|زرمدين
Beni Hassen|بني حسان
Jemmal|جمال
Bembla|بنبلة
Moknine|المكنين
Bekalta|بكالطة
Teboulba|طبلبة
Ksar Hellal|قصر هلال
Ksibet el-Médiouni|قصيبة المديوني
Sayada-Lamta-Bou Hajar|صيادة لمطة بوحجر
Nabeul|نابل
Dar Chaâbane El Fehri|دار شعبان الفهري
Béni Khiar|بني خيار
Korba|قربة
Menzel Temime|منزل تميم
El Mida|الميدة
Kélibia|قليبية
Hammam Ghezèze|حمام الغزاز
El Haouaria|الهوارية
Takelsa|تاكلسة
Soliman|سليمان
Menzel Bouzelfa|منزل بوزلفة
Béni Khalled|بني خلاد
Grombalia|قرمبالية
Bou Argoub|بوعرقوب
Hammamet|الحمامات
Sfax Ville|صفاقس المدينة
Sfax Ouest|صفاقس الغربية
Sfax Sud|صفاقس الجنوبية
Sakiet Ezzit|ساقية الزيت
Sakiet Eddaïer|ساقية الدائر
Thyna|طينة
Agareb|عقارب
Djebiniana|جبنيانة
El Amra|العامرة
El Hencha|الحنشة
Menzel Chaker|منزل شاكر
Ghraïba|الغريبة
Bir Ali Ben Khalifa|بئر علي بن خليفة
Skhira|الصخيرة
Mahrès|المحرس
Kerkennah|قرقنة
Sidi Bouzid Ouest|سيدي بوزيد الغربية
Sidi Bouzid Est|سيدي بوزيد الشرقية
Jilma|جلمة
Cebbala Ouled Asker|السبالة أولاد عسكر
Bir El Hafey|بئر الحفي
Sidi Ali Ben Aoun|سيدي علي بن عون
Menzel Bouzaiane|منزل بوزيان
Meknassy|المكناسي
Souk Jedid|السوق الجديد
Mezzouna|المزونة
Regueb|الرقاب
Ouled Haffouz|أولاد حفوز
Siliana Nord|سليانة الشمالية
Siliana Sud|سليانة الجنوبية
Bou Arada|بوعرادة
Gaâfour|قعفور
El Krib|الكريب
Bourouis|بورويس
Makthar|مكثر
Rouhia|الروحية
Kesra|كسرى
Bargou|برقو
El Aroussa|العروسة
Sousse Ville|سوسة المدينة
Sousse Riadh|سوسة الرياض
Sousse Jawhara|سوسة جوهرة
Sousse Sidi Abdelhamid|سوسة سيدي عبد الحميد
Hammam Sousse|حمام سوسة
Akouda|أكودة
Kalâa Kebira|القلعة الكبرى
Sidi Bou Ali|سيدي بوعلي
Hergla|هرقلة
Enfidha|النفيضة
Bouficha|بوفيشة
Kondar|كندار
Sidi El Hani|سيدي الهاني
M’saken|مساكن
Kalâa Seghira|القلعة الصغرى
Zaouiet Ksibet Thrayet|زاوية قصيبة ثريات
Tataouine Nord|تطاوين الشمالية
Tataouine Sud|تطاوين الجنوبية
Smâr|سمار
Bir Lahmar|بئر الأحمر
Ghomrassen|غمراسن
Dhehiba|الذهيبة
Remada|رمادة
Tozeur|توزر
Degache|دقاش
Tameghza|تمغزة
Nefta|نفطة
Hazoua|حزوة
Carthage|قرطاج
La Médina|المدينة
Bab El Bhar|باب البحر
Bab Souika|باب سويقة
El Omrane|العمران
El Omrane supérieur|العمران الأعلى
Ettahrir|التحرير
El Menzah|المنزه
Cité El Khadra|حي الخضراء
Le Bardo|باردو
Séjoumi|السيجومي
Hraïria|الحرايرية
Sidi Hassine|سيدي حسين
El Ouardia|الوردية
El Kabaria|الكبارية
Sidi El Béchir|سيدي البشير
Djebel Jelloud|جبل الجلود
La Goulette|حلق الوادي
Le Kram|الكرم
La Marsa|المرسى
Zaghouan|زغوان
Zriba|الزريبة
Bir Mcherga|بئر مشارقة
Djebel Oust|جبل الوسط
El Fahs|الفحص
Nadhour|الناظور
Saouaf|الصواف
`;
/* Quartiers des autres pays (liste ZN du module Artisans) */
const RAW_ZN=`
Nasr City|مدينة نصر
Héliopolis|مصر الجديدة
Maadi|المعادي
Zamalek|الزمالك
Garden City|جاردن سيتي
Choubra|شبرا
Mokattam|المقطم
Nouveau Caire|القاهرة الجديدة
Montaza|المنتزه
Sidi Gaber|سيدي جابر
Smouha|سموحة
Miami|ميامي
Agami|العجمي
El Raml|الرمل
Borg El Arab|برج العرب
Dokki|الدقي
Mohandessin|المهندسين
Haram|الهرم
Agouza|العجوزة
Imbaba|إمبابة
6-Octobre|6 أكتوبر
Cheikh Zayed|الشيخ زايد
Rive Est|الضفة الشرقية
Rive Ouest|الضفة الغربية
Karnak|الكرنك
El Awamia|العوامية
Centre-ville|وسط المدينة
Éléphantine|الفنتين
Sahary|الصحاري
Kom Ombo|كوم أمبو
El Sharq|الشرق
El Arab|العرب
El Manakh|المناخ
Port-Fouad|بورفؤاد
El Zohour|الزهور
Toriel|توريل
El Gamaa|الجامعة
Talkha|طلخا
Sigar|سيجر
El Bahr|البحر
Kafr Essam|كفر عصام
Naama Bay|خليج نعمة
Hadaba|الهضبة
Nabq|نبق
Sharks Bay|خليج القرش
Old Market|السوق القديم
El Dahar|الدهار
Sakkala|السقالة
El Kawther|الكوثر
El Mamsha|الممشى
Sahl Hasheesh|سهل حشيش
Olaya|العليا
Al Malaz|الملز
Al Sulimaniyah|السليمانية
Al Nakheel|النخيل
Al Yasmin|الياسمين
Al Muruj|المروج
Al Aziziyah|العزيزية
Diriyah|الدرعية
Al Balad|البلد
Al Rawdah|الروضة
Al Hamra|الحمراء
Al Safa|الصفا
Al Shati|الشاطئ
Obhur|أبحر
Al Salamah|السلامة
Al Awali|العوالي
Al Shawqiyah|الشوقية
Al Zahir|الزاهر
Al Naseem|النسيم
Quba|قباء
Al Khalidiyah|الخالدية
Al Uyun|العيون
Sultanah|سلطانة
Al Faisaliyah|الفيصلية
Al Fursan|الفرسان
Al Nuzha|النزهة
Al Jalawiyah|الجلوية
Al Aqrabiyah|العقربية
Al Thuqbah|الثقبة
Al Rakah|الراكة
Al Ulaya|العليا
Corniche|الكورنيش
Al Sulaimaniyah|السليمانية
Al Manhal|المنهل
Al Mansak|المنسك
Al Muwazafin|الموظفين
Deira|ديرة
Bur Dubaï|بر دبي
Jumeirah|جميرا
Al Barsha|البرشاء
Dubai Marina|دبي مارينا
Business Bay|الخليج التجاري
Al Quoz|القوز
Mirdif|مردف
Al Mushrif|المشرف
Khalifa City|مدينة خليفة
Al Reem|الريم
Musaffah|مصفح
Al Bateen|البطين
Al Majaz|المجاز
Al Nahda|النهدة
Al Qasimia|القاسمية
Muwaileh|مويلح
Al Khan|الخان
Al Nuaimiya|النعيمية
Al Rashidiya|الراشدية
Al Jurf|الجرف
Al Rawda|الروضة
Al Dhait|الظيت
Khuzam|خزام
Dibba|دبا
Al Faseel|الفصيل
Mirbah|مربح
Al Jimi|الجيمي
Al Muwaiji|المويجعي
Al Hili|الهيلي
Al Towayya|الطوية
Zakher|زاخر
West Bay|الخليج الغربي
Al Sadd|السد
Msheireb|مشيرب
Al Dafna|الدفنة
The Pearl|اللؤلؤة
Al Waab|الوعب
Bin Mahmoud|بن محمود
Najma|نجمة
Muaither|معيذر
Al Gharafa|الغرافة
Education City|المدينة التعليمية
Abu Hamour|أبو هامور
Ain Khaled|عين خالد
Al Wukair|الوكير
Mesaieed|مسيعيد
Barwa City|مدينة بروة
Al Thakhira|الذخيرة
Simaisma|سميسمة
Umm Salal Mohammed|أم صلال محمد
Umm Salal Ali|أم صلال علي
Al Kharaitiyat|الخريطيات
Mezzeh|المزة
Abou Roummaneh|أبو رمانة
Al Malki|المالكي
Bab Touma|باب توما
Kafr Sousseh|كفرسوسة
Al Midan|الميدان
Rukn al-Din|ركن الدين
Jaramana|جرمانا
Al Jamiliyah|الجميلية
Al Furqan|الفرقان
Al Shahba|الشهباء
Al Hamdaniyah|الحمدانية
Bab al-Faraj|باب الفرج
Al Hamidiyah|الحميدية
Al Inshaat|الإنشاءات
Al Waer|الوعر
Bab Amr|بابا عمرو
Al Ziraa|الزراعة
Al Tabiyat|الطابيات
Cheikh Daher|الشيخ ضاهر
Raml al-Janoubi|الرمل الجنوبي
Al Hader|الحاضر
Al Murabit|المرابط
Al Sabouniyah|الصابونية
Bab Qibli|باب قبلي
Banias|بانياس
`;
const EN_PL={"Kef":"El Kef","Le Kef":"El Kef","Le Caire":"Cairo","Alexandrie":"Alexandria","Gizeh":"Giza","Louxor":"Luxor","Assouan":"Aswan","Port-Saïd":"Port Said","Mansourah":"Mansoura","Charm el-Cheikh":"Sharm El Sheikh","Riyad":"Riyadh","Djeddah":"Jeddah","La Mecque":"Mecca","Médine":"Medina","Khobar":"Al Khobar","Tabouk":"Tabuk","Dubaï":"Dubai","Abou Dabi":"Abu Dhabi","Charjah":"Sharjah","Ras el-Khaïmah":"Ras Al Khaimah","Damas":"Damascus","Alep":"Aleppo","Lattaquié":"Latakia","Tartous":"Tartus","Bur Dubaï":"Bur Dubai","Nouveau Caire":"New Cairo","Héliopolis":"Heliopolis","Choubra":"Shubra","Éléphantine":"Elephantine","Rive Est":"East Bank","Rive Ouest":"West Bank","Centre-ville":"Town centre","Nouvelle Médina":"Nouvelle Medina","La Médina":"Medina","Ariana Ville":"Ariana City","Sfax Ville":"Sfax City","Sousse Ville":"Sousse City"};
const RAW_MORE=`
janvier|January|جانفي
février|February|فيفري
mars|March|مارس
avril|April|أفريل
mai|May|ماي
juin|June|جوان
juillet|July|جويلية
août|August|أوت
septembre|September|سبتمبر
octobre|October|أكتوبر
novembre|November|نوفمبر
décembre|December|ديسمبر
Renvoyer le code dans|Resend code in|إعادة إرسال الرمز بعد
Effacer la recherche|Clear search|مسح البحث
Masquer la barre de recherche|Hide search bar|إخفاء شريط البحث
Afficher la recherche et les filtres|Show search and filters|إظهار البحث والتصفية
Aujourd’hui|Today|اليوم
Appliquer|Apply|تطبيق
Prénom​|First name|First name
Nom​|Last name|Last name
Entrez votre prénom​|Enter your first name|Enter your first name
Entrez votre nom​|Enter your last name|Enter your last name
Les deux écritures sont obligatoires : votre nom s’affiche en arabe quand le site est en arabe, en lettres latines sinon.|Both spellings are required: your name appears in Arabic when the site is in Arabic, and in Latin letters otherwise.|الكتابتان إجباريتان: يظهر اسمك بالعربية عندما يكون الموقع بالعربية، وبالأحرف اللاتينية في غير ذلك.
Saisissez votre prénom et votre nom en arabe.|Enter your first and last name in Arabic.|أدخل اسمك ولقبك بالعربية.
Prénom et nom en arabe : lettres arabes uniquement.|First and last name in Arabic: Arabic letters only.|الاسم واللقب بالعربية: أحرف عربية فقط.
Ville…|City…|المدينة…
+ Photo|+ Photo|+ صورة
Confirmation|Confirmation|تأكيد
Ce champ est obligatoire.|This field is required.|هذا الحقل إجباري.
Utilisez seulement des lettres.|Use letters only.|استخدم الأحرف فقط.
Le code contient 4 chiffres.|The code has 4 digits.|يتكوّن الرمز من 4 أرقام.
Merci de cocher cette case pour continuer.|Please tick this box to continue.|يرجى تحديد هذه الخانة للمتابعة.
Photo précédente|Previous photo|الصورة السابقة
Photo suivante|Next photo|الصورة التالية
Photo|Photo|صورة
Français (maquette)|Français (mockup)|Français (نموذج)
English (maquette)|English (mockup)|English (نموذج)
العربية (maquette)|العربية (mockup)|العربية (نموذج)
Français|Français|Français
English|English|English
العربية|العربية|العربية
Choisir le pays|Choose a country|اختر البلد
Je suis artisan, je m’inscris|I’m a tradesperson, sign me up|أنا حرفي، أريد التسجيل
Le champ arabe doit être écrit en lettres arabes.|The Arabic field must be written in Arabic script.|يجب كتابة الحقل العربي بحروف عربية.
Le texte arabe s’affiche quand le site est en arabe. Laissé vide, le texte français s’affiche.|The Arabic text is shown when the site is in Arabic. If left empty, the French text is shown.|يظهر النص العربي عندما يكون الموقع بالعربية. إذا تُرك فارغًا، يظهر النص الفرنسي.
Savoir-faire en arabe|Skill in Arabic|المهارة بالعربية
Cette présentation s’affiche quand le site est en arabe.|This introduction is shown when the site is in Arabic.|تظهر هذه النبذة عندما يكون الموقع بالعربية.
(obligatoire)|(required)|(إجباري)
(obligatoire)​|(required)|(required)
Saisissez aussi votre présentation en arabe.|Also enter your introduction in Arabic.|اكتب نبذتك بالعربية أيضًا.
Présentez-vous en quelques lignes​|Introduce yourself in a few lines|Introduce yourself in a few lines
Votre métier, vos années d’expérience, les zones où vous intervenez…​|Your trade, your years of experience, the areas where you work…|Your trade, your years of experience, the areas where you work…
Écrivez ce que vous savez faire​|Write what you can do|Write what you can do
Nom de la société​|Company name|Company name
Nom du dossier​|Folder name|Folder name
`;

/* DEMO : fiches artisans de la maquette (présentations, savoir-faire, noms de dossiers, avis).
   En production ce sont des contenus saisis par les utilisateurs : ils ne sont pas traduits.
   29/11 : la colonne arabe = le champ « arabe » saisi par l'artisan (un champ FR + un champ AR par donnée). */
const RAW_DEMO=`Entreprise Al Amal|Al Amal Company|مؤسسة الأمل
Société Sud Travaux|Sud Travaux Company|شركة أشغال الجنوب
Groupe Batipro|Batipro Group|مجمع باتيبرو
Atelier Ben Youssef|Ben Youssef Workshop|ورشة بن يوسف
Maison Carthage Services|Carthage Services|دار قرطاج للخدمات
Établissements Mansour|Mansour Establishments|مؤسسات منصور
Plombier depuis 15 ans, je répare les fuites, installe salles de bain et chauffe-eau. Intervention rapide dans tout le gouvernorat de Gabès.|Plumber for 15 years: I fix leaks and install bathrooms and water heaters. Fast service across the whole Gabes governorate.|سبّاك منذ 15 سنة، أصلح التسرّبات وأركّب الحمّامات وسخّانات الماء. تدخّل سريع في كامل ولاية قابس.
Installation et mise aux normes électriques pour villas et appartements. Dépannage urgent.|Electrical installation and compliance work for villas and apartments. Urgent repairs.|تركيب وتطابق مع معايير الكهرباء للفيلات والشقق. إصلاح عاجل للأعطال.
Maçon et carreleur, 25 ans de chantiers : extensions, rénovations, façades.|Mason and tiler with 25 years on site: extensions, renovations, façades.|بنّاء ومبلّط بخبرة 25 سنة في الورشات: توسعات، ترميمات، واجهات.
Pâtisserie maison et traiteur pour mariages, fêtes et anniversaires. Commande 3 jours à l’avance.|Homemade pastries and catering for weddings, parties and birthdays. Order 3 days ahead.|حلويات منزلية وتموين للأعراس والحفلات وأعياد الميلاد. الطلب قبل 3 أيام.
Menuiserie bois sur mesure : portes, cuisines, placards.|Made-to-measure woodwork: doors, kitchens, wardrobes.|نجارة خشب حسب الطلب: أبواب، مطابخ، خزائن.
Création et entretien de jardins, taille de haies et arrosage automatique.|Garden design and upkeep, hedge trimming and automatic watering.|تهيئة الحدائق وصيانتها، تقليم الأسيجة والسقي الآلي.
Plomberie et sanitaire à La Marsa et au Grand Tunis : installation, réparation, recherche de fuites.|Plumbing and sanitary work in La Marsa and Greater Tunis: installation, repairs, leak detection.|سباكة وتجهيزات صحية بالمرسى وتونس الكبرى: تركيب، إصلاح، كشف التسرّبات.
Peinture intérieure et extérieure, enduits décoratifs et ravalement de façade.|Interior and exterior painting, decorative plaster and façade renovation.|دهن داخلي وخارجي، طلاء ديكوري وتجديد الواجهات.
Plombier sanitaire qualifié au Caire : dépannage urgent, tuyauterie, chauffe-eau et installation salle de bain.|Qualified plumber in Cairo: urgent repairs, piping, water heaters and bathroom installation.|سبّاك مؤهَّل بالقاهرة: إصلاح عاجل، أنابيب، سخّانات الماء وتركيب الحمّامات.
Électricien professionnel à Alexandrie : tableaux électriques, éclairage LED moderne et climatisation.|Professional electrician in Alexandria: electrical panels, modern LED lighting and air conditioning.|كهربائي محترف بالإسكندرية: لوحات كهربائية، إضاءة LED حديثة وتكييف.
Spécialiste climatisation centrale et split à Riyad : installation, recharge fréon et maintenance rapide.|Central and split air-conditioning specialist in Riyadh: installation, refrigerant refills and quick maintenance.|مختص في التكييف المركزي والسبليت بالرياض: تركيب، تعبئة الفريون وصيانة سريعة.
Menuiserie bois et cuisines sur mesure à Djeddah : portes sculptées, placards et agencement de villas.|Custom woodwork and kitchens in Jeddah: carved doors, wardrobes and villa fit-outs.|نجارة خشب ومطابخ حسب الطلب بجدة: أبواب منحوتة، خزائن وتجهيز الفيلات.
Peintre décorateur à Dubaï : peintures intérieures modernes, stuc, stucco vénitien et façades extérieures.|Decorative painter in Dubai: modern interior paintwork, stucco, Venetian plaster and exterior façades.|نقّاش ديكور بدبي: دهانات داخلية عصرية، جبس وستوكو فينيسي وواجهات خارجية.
Installations électriques et domotique pour résidences et commerces à Abou Dabi.|Electrical installations and home automation for homes and businesses in Abu Dhabi.|تركيبات كهربائية وأنظمة المنزل الذكي للمساكن والمحلات التجارية بأبوظبي.
Plombier sanitaire à Doha : réparation urgente fuite d'eau, pompes et robinetterie de luxe.|Plumber in Doha: urgent water-leak repairs, pumps and premium taps and fittings.|سبّاك بالدوحة: إصلاح عاجل لتسرّب المياه، مضخات وحنفيات فاخرة.
Maître carreleur à Damas : mosaïque traditionnelle, faïence, marbre et carrelage grand format.|Master tiler in Damascus: traditional mosaic, wall tiles, marble and large-format tiling.|معلّم تبليط بدمشق: فسيفساء تقليدية، سيراميك، رخام وبلاط كبير الحجم.
Plomberie sanitaire, recherche de fuite et pose chauffe-eau à La Marsa et Gammarth. Intervention d'urgence soignée.|Plumbing, leak detection and water-heater fitting in La Marsa and Gammarth. Careful emergency service.|سباكة وتجهيزات صحية، كشف التسرّب وتركيب سخّان الماء بالمرسى وقمرت. تدخّل عاجل بإتقان.
Électricien qualifié pour villas et résidences : installation générale, tableaux électriques et mise aux normes.|Qualified electrician for villas and residences: general installation, electrical panels and compliance work.|كهربائي مؤهَّل للفيلات والمساكن: تركيب عام، لوحات كهربائية وتطابق مع المعايير.
Peinture décorative intérieure et extérieure, stuc, papier peint et rénovation complète d'appartements.|Decorative interior and exterior painting, stucco, wallpaper and full apartment renovation.|دهن ديكوري داخلي وخارجي، جبس، ورق جدران وترميم كامل للشقق.
Menuiserie bois massif et agencement sur mesure : portes, cuisines, placards et dressings haut de gamme.|Solid-wood joinery and bespoke fit-outs: doors, kitchens, wardrobes and high-end dressing rooms.|نجارة الخشب الصلب والتجهيز حسب الطلب: أبواب، مطابخ، خزائن وغرف ملابس راقية.
Installation, recharge gaz fréon et réparation tous types de climatiseurs split et gainables sur le Grand Tunis.|Installation, refrigerant refills and repair of all types of split and ducted air conditioners in Greater Tunis.|تركيب، تعبئة غاز الفريون وإصلاح جميع أنواع المكيّفات (سبليت ومخفية) بتونس الكبرى.
Maçonnerie gros œuvre et second œuvre : fondations, surélévation, clôtures et chapes béton.|Structural and finishing masonry: foundations, extra storeys, fencing and concrete screeds.|أشغال بناء الهيكل والتشطيب: أساسات، طوابق إضافية، أسوار وأرضيات إسمنتية.
Pâtisserie artisanale et gâteaux sur commande pour mariages, réceptions et fêtes à Bizerte.|Artisan pastries and made-to-order cakes for weddings, receptions and parties in Bizerte.|حلويات تقليدية وكعك حسب الطلب للأعراس والحفلات والمناسبات ببنزرت.
Pose de carrelage grand format, faïence murale et marbre pour villas et commerces au Sahel.|Large-format tiling, wall tiles and marble for villas and shops in the Sahel.|تبليط بالبلاط كبير الحجم، سيراميك جداري ورخام للفيلات والمحلات بالساحل.
Entretien de jardins de villas, pose de gazon en rouleau, taille de palmiers et systèmes d'arrosage automatique.|Villa garden upkeep, turf laying, palm-tree pruning and automatic irrigation systems.|صيانة حدائق الفيلات، تركيب العشب الجاهز، تقليم النخيل وأنظمة السقي الآلي.
Dépannage plomberie d'urgence, débouchage canalisation, installation chauffe-eau solaire et rénovation sanitaire à Sfax.|Emergency plumbing repairs, drain unblocking, solar water-heater installation and bathroom renovation in Sfax.|إصلاح سباكة عاجل، فتح المجاري، تركيب سخّان شمسي وتجديد التجهيزات الصحية بصفاقس.
Installation électrique complète pour maisons neuves, interphonie et éclairage de jardin à Monastir et Skanes.|Complete electrical installation for new homes, intercoms and garden lighting in Monastir and Skanes.|تركيب كهربائي كامل للمنازل الجديدة، الهاتف الداخلي وإنارة الحدائق بالمنستير والاسكانس.
Ferronnerie d'art et soudure métallique : portes blindées, fenêtres forgées, rampes et hangars à Kairouan.|Wrought-iron work and metal welding: security doors, forged windows, railings and sheds in Kairouan.|حدادة فنية ولحام معادن: أبواب مصفّحة، نوافذ حديد مشغول، درابزين وحظائر بالقيروان.
Menuiserie aluminium et PVC : fenêtres double vitrage, volets roulants motorisés et vérandas dans tout le Cap Bon.|Aluminium and PVC joinery: double-glazed windows, motorised roller shutters and verandas across Cap Bon.|نجارة ألمنيوم وPVC: نوافذ بزجاج مزدوج، ستائر دوّارة آلية وشرفات مغلقة بكامل الوطن القبلي.
Peintre artisan à Djerba : chaux traditionnelle djerbienne, rénovation de menzels et peintures modernes extérieures.|Craftsman painter in Djerba: traditional Djerbian lime wash, menzel renovation and modern exterior paints.|نقّاش حرفي بجربة: الجير التقليدي الجربي، ترميم المنازل التقليدية (المنزل) ودهانات خارجية عصرية.
Mécanicien auto à domicile : diagnostic valise, remplacement plaquettes, vidange et dépannage sur route à Béja.|Mobile car mechanic: diagnostic scan, brake-pad replacement, oil change and roadside repairs in Beja.|ميكانيكي سيارات متنقّل: تشخيص إلكتروني، تغيير فرامل، تفريغ الزيت وإصلاح على الطريق بباجة.
Plombier chauffagiste expérimenté à Bizerte : dépannage fuite, radiateurs, chaudières murales et conduites d'eau.|Experienced plumber and heating engineer in Bizerte: leak repairs, radiators, wall-mounted boilers and water pipes.|سبّاك وفنّي تدفئة ذو خبرة ببنزرت: إصلاح التسرّبات، مشعّات، مراجل جدارية وقنوات المياه.
Couture traditionnelle et moderne à Mahdia : broderie au fil d'or, caftans, robes de mariée et retouches.|Traditional and modern tailoring in Mahdia: gold-thread embroidery, kaftans, wedding dresses and alterations.|خياطة تقليدية وعصرية بالمهدية: تطريز بخيط الذهب، قفاطين، فساتين أعراس وتعديلات.
Installation et maintenance de climatisation et chambres froides commerciales pour professionnels et particuliers à Sfax.|Installation and maintenance of air conditioning and commercial cold rooms for businesses and individuals in Sfax.|تركيب وصيانة التكييف والغرف الباردة التجارية للمهنيين والأفراد بصفاقس.
Électricien à Gabès : installation domestique neuve, raccordement panneaux solaires et sécurité électrique.|Electrician in Gabes: new home wiring, solar-panel connection and electrical safety.|كهربائي بقابس: تركيب كهربائي منزلي جديد، ربط الألواح الشمسية وسلامة التمديدات الكهربائية.
Traiteur gastronomique tunisien : couscous d'antan, tajines, salés de fête et buffets complets pour cérémonies.|Tunisian gourmet catering: traditional couscous, tajines, savoury party bites and full buffets for ceremonies.|مموّن حفلات بالأكلات التونسية الراقية: كسكسي على الطريقة القديمة، طواجن، مملّحات الأفراح وبوفيهات كاملة للمناسبات.
Maçon traditionnel spécialiste de la pierre de taille à Zaghouan : voûtes, arcades et bâtisses en pierre naturelle.|Traditional mason specialising in dressed stone in Zaghouan: vaults, arches and natural-stone buildings.|بنّاء تقليدي مختص في الحجر المنحوت بزغوان: أقبية، أقواس وبنايات بالحجر الطبيعي.
Charpente en bois, auvents, pergolas et abris de jardin construits avec des bois traités haute résistance.|Timber framing, canopies, pergolas and garden sheds built with high-resistance treated wood.|هياكل خشبية، مظلّات، برغولات ومآوي للحدائق من خشب معالج عالي المقاومة.
Dépannage plomberie express à Mégrine et Radès : fuite d'eau, sanibroyeur, robinet et débouchage évier.|Express plumbing repairs in Megrine and Rades: water leaks, macerators, taps and sink unblocking.|إصلاح سباكة سريع بمقرين ورادس: تسرّب المياه، طاحونة المراحيض، حنفيات وفتح أحواض الغسيل.
Peinture intérieure et façade au Kef : préparation des murs, enduit lissé et peintures anti-humidité durables.|Interior and façade painting in El Kef: wall preparation, smooth plaster and durable damp-proof paints.|دهن داخلي وواجهات بالكاف: تهيئة الجدران، طلاء أملس ودهانات مقاومة للرطوبة ومتينة.
Électricien à Sousse et Kantaoui : dépannage urgent, installation domotique, caméras IP et alarme sans fil.|Electrician in Sousse and Kantaoui: urgent repairs, home automation, IP cameras and wireless alarms.|كهربائي بسوسة والقنطاوي: إصلاح عاجل، تركيب المنزل الذكي، كاميرات IP وإنذار لاسلكي.
Paysagiste et entretien de parcs et jardins privés sur La Marsa, Gammarth et Carthage. Devis gratuit.|Landscaper maintaining parks and private gardens in La Marsa, Gammarth and Carthage. Free quote.|مهندس مناظر طبيعية وصيانة الحدائق الخاصة بالمرسى وقمرت وقرطاج. عرض سعر مجاني.
Atelier de menuiserie bois à Monastir : fabrication sur commande de chambres à coucher, salons et boiseries.|Woodworking shop in Monastir: made-to-order bedrooms, living rooms and panelling.|ورشة نجارة بالمنستير: صنع غرف النوم وقاعات الجلوس والتلبيس الخشبي حسب الطلب.
Carreleur mosaïste à Djerba : dallage terrasse, contour piscine, faïence hammam et salles de bain artisanales.|Mosaic tiler in Djerba: terrace paving, pool surrounds, hammam tiles and handcrafted bathrooms.|مبلّط وفنان فسيفساء بجربة: تبليط المصطبات، محيط المسابح، سيراميك الحمّام والحمّامات الحرفية.
Fuite d’eau|Water leak|تسرّب مياه
Chauffe-eau|Water heater|سخّان ماء
Sanitaire|Sanitaryware|تجهيزات صحية
Débouchage|Drain unblocking|فتح المجاري
Robinetterie|Taps and fittings|حنفيات
Tableau électrique|Electrical panel|لوحة كهربائية
Installation neuve|New installation|تركيب جديد
Dépannage|Repairs|إصلاح الأعطال
Éclairage|Lighting|إنارة
Climatisation|Air conditioning|تكييف
Carrelage|Tiling|تبليط
Enduit|Plastering|طلاء الجدران
Dalle béton|Concrete slab|بلاطة إسمنتية
Extension|Extension|توسعة
Rénovation|Renovation|ترميم
Gâteau de mariage|Wedding cake|كعكة الزفاف
Makroud|Makroud|مقروض
Pâtisserie orientale|Oriental pastries|حلويات شرقية
Traiteur|Catering|تموين حفلات
Anniversaire|Birthdays|أعياد الميلاد
Porte sur mesure|Custom door|باب حسب الطلب
Cuisine|Kitchen|مطبخ
Placard|Wardrobe|خزانة
Charpente bois|Timber framing|هيكل خشبي
Parquet|Parquet flooring|باركيه
Taille de haies|Hedge trimming|تقليم الأسيجة
Pelouse|Lawn|عشب
Arrosage automatique|Automatic watering|سقي آلي
Palmiers|Palm trees|نخيل
Recherche de fuite|Leak detection|كشف التسرّب
Peinture intérieure|Interior painting|دهن داخلي
Enduit décoratif|Decorative plaster|طلاء ديكوري
Façade|Façade|واجهة
Papier peint|Wallpaper|ورق جدران
Éclairage LED|LED lighting|إنارة LED
Climatisation Split|Split air conditioning|مكيّف سبليت
Entretien climatiseur|Air-conditioner servicing|صيانة المكيّف
Gainable|Ducted systems|مكيّف مخفي
Dépannage urgent|Urgent repairs|إصلاح عاجل
Bois noble|Fine hardwood|خشب نبيل
Stucco|Stucco|ستوكو
Domotique|Home automation|المنزل الذكي
Mise aux normes|Compliance work|مطابقة المعايير
Éclairage extérieur|Outdoor lighting|إنارة خارجية
Pompe à eau|Water pump|مضخة مياه
Carrelage grand format|Large-format tiling|بلاط كبير الحجم
Mosaïque|Mosaic|فسيفساء
Marbre|Marble|رخام
Dépannage 24/7|24/7 repairs|إصلاح على مدار الساعة
Cuisine moderne|Modern kitchen|مطبخ عصري
Placard mural|Built-in wardrobe|خزانة جدارية
Bois massif|Solid wood|خشب صلب
Installation climatiseur|Air-conditioner installation|تركيب المكيّفات
Recharge gaz|Gas refill|تعبئة الغاز
Nettoyage filtre|Filter cleaning|تنظيف المصفاة
Béton armé|Reinforced concrete|إسمنت مسلّح
Extension villa|Villa extension|توسعة فيلا
Mur de clôture|Boundary wall|سور
Enduit façade|Façade plaster|طلاء الواجهات
Gâteaux orientaux|Oriental cakes|حلويات شرقية
Pâtisserie fine|Fine pastries|حلويات راقية
Buffet mariage|Wedding buffet|بوفيه الأعراس
Baklawa|Baklava|بقلاوة
Carrelage 60x120|60x120 tiles|بلاط 60×120
Faïence cuisine|Kitchen wall tiles|سيراميك المطبخ
Pose marbre|Marble laying|تركيب الرخام
Chape|Screed|أرضية إسمنتية
Gazon naturel|Natural turf|عشب طبيعي
Taille oliviers|Olive-tree pruning|تقليم الزيتون
Arrosage goutte à goutte|Drip irrigation|سقي بالتنقيط
Aménagement extérieur|Outdoor landscaping|تهيئة الفضاءات الخارجية
Chauffe-eau solaire|Solar water heater|سخّان شمسي
Débouchage haute pression|High-pressure drain unblocking|فتح المجاري بالضغط العالي
Canalisation|Piping|قنوات
Installation villa|Villa installation|تركيب كهربائي لفيلا
Interphone|Intercom|هاتف داخلي
Tableau divisionnaire|Sub-distribution board|لوحة توزيع فرعية
Éclairage jardin|Garden lighting|إنارة الحديقة
Portail fer forgé|Wrought-iron gate|باب حديد مشغول
Grilles de sécurité|Security grilles|شبابيك حماية
Rampe d'escalier|Stair railing|درابزين الدرج
Structure métallique|Steel structure|هيكل معدني
Menuiserie aluminium|Aluminium joinery|نجارة ألمنيوم
Volets roulants|Roller shutters|ستائر دوّارة
Moustiquaires|Insect screens|شباك الناموس
Véranda|Veranda|شرفة مغلقة
Chaux traditionnelle|Traditional lime wash|الجير التقليدي
Façade houch|Houch façade|واجهة الحوش
Peinture étanche|Waterproof paint|دهن مقاوم للماء
Décoration|Decoration|ديكور
Diagnostic moteur|Engine diagnostics|تشخيص المحرّك
Freinage|Braking|الفرامل
Vidange à domicile|Home oil change|تفريغ الزيت في المنزل
Dépannage panne|Breakdown repairs|إصلاح الأعطال الطارئة
Fuite d'eau urgente|Urgent water leak|تسرّب مياه عاجل
Installation gaz|Gas installation|تركيب الغاز
Robe traditionnelle|Traditional dress|لباس تقليدي
Broderie soie|Silk embroidery|تطريز بالحرير
Retouche urgente|Urgent alterations|تعديل عاجل
Rideaux|Curtains|ستائر
Installation split|Split installation|تركيب سبليت
Chambre froide|Cold room|غرفة باردة
Entretien régulier|Regular servicing|صيانة دورية
Régulation|Control systems|أنظمة التحكّم
Câblage maison|Home wiring|تمديدات المنزل
Prises et interrupteurs|Sockets and switches|مآخذ ومفاتيح
Énergie solaire|Solar energy|طاقة شمسية
Mise à la terre|Earthing|التأريض
Couscous tunisien|Tunisian couscous|كسكسي تونسي
Buffet dînatoire|Buffet dinner|بوفيه عشاء
Salés prestige|Premium savouries|مملّحات فاخرة
Événements|Events|مناسبات
Construction pierre|Stone building|بناء بالحجر
Restauration|Restoration|ترميم المباني القديمة
Carrelage extérieur|Outdoor tiling|تبليط خارجي
Pergola jardin|Garden pergola|برغولة حديقة
Toiture tuiles|Tiled roofing|سقف القرميد
Isolation bois|Timber insulation|عزل الخشب
Fuite d'eau|Water leak|تسرّب مياه
Raccordement|Connection work|توصيلات
Chauffe-eau électrique|Electric water heater|سخّان ماء كهربائي
Peinture mate/satinée|Matt/satin paint|دهن مطفأ/ساتان
Enduit fin|Fine plaster|طلاء ناعم
Ravalement|Façade renovation|تجديد الواجهات
Électricité générale|General electrical work|كهرباء عامة
Caméras surveillance|Surveillance cameras|كاميرات مراقبة
Alarme|Alarm|إنذار
Création jardin|Garden design|تهيئة حديقة
Gazon en rouleau|Rolled turf|عشب جاهز
Élagage palmiers|Palm pruning|تقليم النخيل
Système arrosage|Irrigation system|نظام سقي
Chambre à coucher|Bedroom|غرفة نوم
Dressing sur mesure|Custom dressing room|غرفة ملابس حسب الطلب
Meuble salle de bain|Bathroom furniture|أثاث الحمّام
Portes|Doors|أبواب
Carrelage piscine|Pool tiling|تبليط المسابح
Terrasse extérieure|Outdoor terrace|مصطبة خارجية
Faïence|Wall tiles|سيراميك جداري
Salle de bain|Bathroom|حمّام
Tableau|Panel|لوحة
Dalle|Slab|بلاطة
Mariage|Wedding|زفاف
Salle de bain 1|Bathroom 1|حمّام 1
Chauffe-eau 1|Water heater 1|سخّان ماء 1
Tuyauterie 1|Piping 1|أنابيب 1
Tuyauterie|Piping|أنابيب
Venu le jour même, travail propre.|Came the same day, clean work.|حضر في نفس اليوم، عمل نظيف.
Fuite réglée en une heure, prix correct.|Leak fixed within an hour, fair price.|تم إصلاح التسرّب في ساعة، والسعر معقول.
Sérieux, un peu en retard.|Reliable, a little late.|جدّي، لكن تأخّر قليلًا.
Tableau refait proprement.|Electrical panel redone neatly.|أعاد تركيب اللوحة الكهربائية بإتقان.
Très compétent.|Very skilled.|كفء جدًا.
Excellente finition du carrelage.|Excellent tiling finish.|تشطيب ممتاز للتبليط.
Gâteau magnifique et délicieux.|Gorgeous and delicious cake.|كعكة رائعة ولذيذة.
Parfait pour le mariage.|Perfect for the wedding.|مثالي للزفاف.
Jardin transformé.|Garden transformed.|تحوّلت الحديقة تمامًا.
Rapide et propre.|Quick and tidy.|سريع ونظيف.
Bon travail.|Good work.|عمل جيد.
Finition parfaite.|Perfect finish.|تشطيب مثالي.
Très ponctuel et travail soigné.|Very punctual and careful work.|دقيق جدًا في المواعيد وعمل متقن.
Intervention rapide et prix juste.|Quick service and a fair price.|تدخّل سريع وسعر عادل.
Dépannage en moins de 2h en plein été, parfait.|Fixed in under 2 hours in the middle of summer, perfect.|إصلاح في أقل من ساعتين في عزّ الصيف، ممتاز.
Finitions parfaites pour notre villa.|Perfect finishing for our villa.|تشطيبات مثالية لفيلتنا.
Travail impeccable et délais respectés.|Impeccable work, deadlines met.|عمل لا تشوبه شائبة والآجال محترمة.
Très professionnel et méticuleux.|Very professional and meticulous.|محترف جدًا ودقيق.
Intervention rapide à West Bay.|Quick callout to West Bay.|تدخّل سريع في الخليج الغربي.
Un vrai maître artisan, superbe travail.|A true master craftsman, superb work.|حرفي معلّم حقيقي، عمل رائع.
Très ponctuel et travail très propre à La Marsa.|Very punctual and very clean work in La Marsa.|دقيق جدًا في المواعيد وعمل نظيف جدًا بالمرسى.
Dépannage rapide en soirée.|Quick evening repair.|إصلاح سريع في المساء.
Tableau refait à neuf, très sérieux.|Panel redone like new, very reliable.|لوحة كهربائية جديدة كليًا، جدّي جدًا.
Finition impeccable, salon magnifique.|Impeccable finish, magnificent living room.|تشطيب لا تشوبه شائبة وقاعة جلوس رائعة.
Un grand artisan de confiance.|A great tradesman you can trust.|حرفي كبير يُوثَق به.
Intervention rapide en plein mois de juillet.|Quick callout in the middle of July.|تدخّل سريع في عزّ شهر جويلية.
Travail costaud et conforme aux plans.|Solid work, true to the plans.|عمل متين ومطابق للمخططات.
Délicieux gâteaux pour nos fiançailles.|Delicious cakes for our engagement.|حلويات لذيذة لخطوبتنا.
Alignement parfait des carreaux.|Perfect tile alignment.|استقامة مثالية للبلاط.
Notre villa à Hammamet est méconnaissable, bravo.|Our villa in Hammamet is unrecognisable, bravo.|فيلتنا بالحمامات لم تعد كما كانت، أحسنت.
Très expérimenté, problème réglé en un clin d’œil.|Very experienced, problem solved in no time.|ذو خبرة كبيرة، حلّ المشكلة في لمح البصر.
Ponctuel et tarif très honnête.|Punctual with a very honest price.|دقيق في المواعيد وسعر نزيه جدًا.
Forge artisanale de très grande qualité.|Very high-quality handcrafted ironwork.|حدادة حرفية عالية الجودة.
Aluminium de première qualité et finitions soignées.|First-class aluminium and careful finishing.|ألمنيوم من الدرجة الأولى وتشطيبات متقنة.
Spécialiste des maisons traditionnelles djerbiennes.|Specialist in traditional Djerbian houses.|مختص في المنازل الجربية التقليدية.
Venu dépanner ma voiture sur place, chapeau.|Came to fix my car on the spot, hats off.|جاء لإصلاح سيارتي في عين المكان، تحية له.
Travail rapide et sérieux.|Fast and serious work.|عمل سريع وجدّي.
Costume de mariage traditionnel somptueux.|Sumptuous traditional wedding outfit.|لباس عرس تقليدي فاخر.
Très bon technicien et respect des horaires.|Very good technician who keeps to the schedule.|فنّي ممتاز ويحترم المواعيد.
Jeune artisan dynamique et très compétent.|Dynamic young tradesman, very skilled.|حرفي شاب نشيط وكفء جدًا.
Buffet copieux et raffiné pour 80 personnes.|Generous, refined buffet for 80 guests.|بوفيه وفير وراقٍ لـ80 شخصًا.
Connaît la pierre de Zaghouan comme personne.|Knows Zaghouan stone like no one else.|يعرف حجر زغوان كما لا يعرفه أحد.
Pergola magnifique, bois traité impeccable.|Beautiful pergola, flawless treated wood.|برغولة رائعة وخشب معالج بإتقان.
Intervenu en 30 minutes, un grand merci.|Arrived within 30 minutes, thank you so much.|تدخّل في 30 دقيقة، شكرًا جزيلًا.
Travail rapide et très propre au Kef.|Fast and very clean work in El Kef.|عمل سريع ونظيف جدًا بالكاف.
Installation caméras au top.|Camera installation was top-notch.|تركيب الكاميرات في المستوى الأعلى.
Équipe très professionnelle et ponctuelle.|Very professional and punctual team.|فريق محترف جدًا ودقيق في المواعيد.
Dressing sur mesure livré dans les temps.|Custom dressing room delivered on time.|غرفة ملابس حسب الطلب سُلّمت في الوقت المحدد.
Piscine carrelée avec une précision rare.|Pool tiled with rare precision.|تبليط المسبح بدقة نادرة.
`;

/* ----- analyse du dictionnaire ----- */
const norm=s=>String(s).replace(/ /g," ").replace(/\s+/g," ").trim().replace(/'/g,"’");
const D={en:new Map(),ar:new Map()};
const stripAcc=s=>s.normalize("NFD").replace(/[̀-ͯ]/g,"");
const EN_W={Nord:"North",Sud:"South",Ouest:"West",Est:"East",Ville:"City",supérieur:"Upper"};
const enPlace=fr=>EN_PL[fr]||stripAcc(fr.split(" ").map(w=>EN_W[w]||w).join(" "));
function addTri(raw){raw.split("\n").forEach(l=>{if(!l.trim())return;const p=l.split("|");if(p.length<3)return;const k=norm(p[0]);D.en.set(k,p[1].trim());D.ar.set(k,p[2].trim())})}
[RAW_UI,RAW_ACCOUNT,RAW_MET,RAW_REF,RAW_MORE,RAW_DEMO].forEach(addTri);
RAW_NAMES.split("\n").forEach(l=>{const p=l.split("|");if(p.length===2)D.ar.set(norm(p[0]),p[1].trim())});
/* lieux : on ne remplace pas un terme déjà défini (ex. pays) */
[RAW_PL,RAW_DLG,RAW_ZN].forEach(r=>r.split("\n").forEach(l=>{if(!l.trim())return;const p=l.split("|");const k=norm(p[0]);if(!D.ar.has(k))D.ar.set(k,p[1].trim());if(!D.en.has(k))D.en.set(k,enPlace(p[0]))}));

/* ---------------------------------------------------------------------
   2. TEXTES À CHIFFRES (règles)
   --------------------------------------------------------------------- */
const MON={"janv.":1,"févr.":2,"mars":3,"avr.":4,"mai":5,"juin":6,"juil.":7,"août":8,"sept.":9,"oct.":10,"nov.":11,"déc.":12,"janvier":1,"février":2,"avril":4,"juillet":7,"septembre":9,"octobre":10,"novembre":11,"décembre":12};
const MEN=["","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MAR=["","جانفي","فيفري","مارس","أفريل","ماي","جوان","جويلية","أوت","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const MFULLEN=["","January","February","March","April","May","June","July","August","September","October","November","December"];
const monRe="janv\\.|févr\\.|mars|avr\\.|mai|juin|juil\\.|août|sept\\.|oct\\.|nov\\.|déc\\.|janvier|février|avril|juillet|septembre|octobre|novembre|décembre";
/* pluriels arabes : [un, deux, 3 à 10, 11 et plus] */
const arN=(n,f)=>{n=+n;return n===1?f[0]:n===2?f[1]:n>=3&&n<=10?n+" "+f[2]:n+" "+f[3]};
const enN=(n,s,p)=>(+n===1?"1 "+s:n+" "+p);
const F_YEAR=["سنة واحدة","سنتان","سنوات","سنة"],F_MONTH=["شهر واحد","شهران","أشهر","شهرًا"],F_PROF=["ملف واحد","ملفان","ملفات","ملفًا"],F_REV=["تقييم واحد","تقييمان","تقييمات","تقييمًا"],F_PHOTO=["صورة واحدة","صورتان","صور","صورة"],F_SKILL=["مهارة واحدة","مهارتان","مهارات","مهارة"],F_REC=["توصية واحدة","توصيتان","توصيات","توصية"],F_RES=["نتيجة واحدة","نتيجتان","نتائج","نتيجة"];
/* règles : [expression, (L, m, T) => texte | null]. L = "en" | "ar". T = traduit un fragment. */
const RULES=[
 [/^Appeler (.+) : (.+)$/,(L,m)=>(L==="en"?"Call ":"اتصل بـ ")+trText(m[1],L)+": "+m[2]],
 [/^(\d+) artisans? sur la carte$/,(L,m)=>L==="en"?(m[1]==="1"?"1 tradesperson on the map":m[1]+" tradespeople on the map"):(m[1]==="1"?"حرفي واحد على الخريطة":m[1]+" حرفيين على الخريطة")],
 [/^Gouvernorat : (.+)$/,(L,m)=>(L==="en"?"Governorate: ":"المدينة: ")+trText(m[1],L)],
 [/^Délégation : (.+)$/,(L,m)=>(L==="en"?"Delegation: ":"المنطقة: ")+trText(m[1],L)],
 [/^(\d+) profils?$/,(L,m)=>L==="en"?enN(m[1],"profile","profiles"):arN(m[1],F_PROF)],
 [/^(\d+) résultats?$/,(L,m)=>L==="en"?enN(m[1],"result","results"):arN(m[1],F_RES)],
 [/^\(?(\d+) avis\)?$/,(L,m)=>{const t=L==="en"?enN(m[1],"review","reviews"):arN(m[1],F_REV);return /^\(/.test(m[0])?"("+t+")":t}],
 [/^(\d+) photos?$/,(L,m)=>L==="en"?enN(m[1],"photo","photos"):arN(m[1],F_PHOTO)],
 [/^(\d+) recommandations?$/,(L,m)=>L==="en"?enN(m[1],"recommendation","recommendations"):arN(m[1],F_REC)],
 [/^Aucune recommandation$/,(L)=>L==="en"?"No recommendations":"لا توصيات"],
 [/^(\d+) ans (\d+) mois$/,(L,m)=>L==="en"?enN(m[1],"year","years")+" "+enN(m[2],"month","months"):arN(m[1],F_YEAR)+" و"+arN(m[2],F_MONTH)],
 [/^(\d+) ans$/,(L,m)=>L==="en"?m[1]+" years old":(+m[1]>10?m[1]+" سنة":arN(m[1],F_YEAR))],
 [/^(\d+) mois$/,(L,m)=>L==="en"?enN(m[1],"month","months"):arN(m[1],F_MONTH)],
 [/^\+ (\d+) savoir-faire$/,(L,m)=>L==="en"?"+ "+m[1]+" skills":"+ "+m[1]+" مهارات"],
 [/^(\d+) artisans? : zoomer$/,(L,m)=>L==="en"?m[1]+" tradespeople: zoom in":m[1]+" حرفيين: قرّب الخريطة"],
 [/^(\d+) \/ (\d+) savoir-faire$/,(L,m)=>m[1]+" / "+m[2]+(L==="en"?" skills":" مهارة")],
 [/^(\d+) \/ (\d+) sélectionnés$/,(L,m)=>m[1]+" / "+m[2]+(L==="en"?" selected":" محددة")],
 [/^Étape (\d) sur (\d)$/,(L,m)=>L==="en"?"Step "+m[1]+" of "+m[2]:"الخطوة "+m[1]+" من "+m[2]],
 [/^Profil complété à (\d+) %$/,(L,m)=>L==="en"?"Profile "+m[1]+"% complete":"اكتمل الملف بنسبة "+m[1]+"%"],
 [/^(\d+) sur (\d+)$/,(L,m)=>L==="en"?m[1]+" out of "+m[2]:m[1]+" من "+m[2]],
 [/^(\d+) min$/,(L,m)=>L==="en"?m[1]+" min":m[1]+" د"],
 [/^(\d+) h (\d+) min$/,(L,m)=>L==="en"?m[1]+" h "+m[2]+" min":m[1]+" س "+m[2]+" د"],
 [/^([\d.,]+) km$/,(L,m)=>L==="en"?m[1]+" km":m[1]+" كم"],
 /* ancienneté : « 5–7 ans », « + 10 ans », « 7–10 ans d’expérience », « 1–6 mois » */
 [/^(\+ )?(\d+)(?:[–-](\d+))? (mois|ans)( d’expérience)?$/,(L,m)=>{
   const u=m[4]==="mois",exp=!!m[5];
   if(L==="en"){const r=m[1]?m[2]+"+":m[3]?m[2]+"–"+m[3]:m[2];const un=u?(m[3]||m[1]?"months":(+m[2]===1?"month":"months")):(m[3]||m[1]?"years":(+m[2]===1?"year":"years"));return r+" "+un+(exp?" of experience":"")}
   const r=m[1]?"أكثر من "+m[2]:m[3]?m[2]+"–"+m[3]:m[2];const un=m[3]||m[1]?(u?"أشهر":"سنوات"):(u?arN(m[2],F_MONTH):arN(m[2],F_YEAR));
   return (exp?"خبرة ":"")+(m[3]||m[1]?r+" "+un:un)}],
 [/^(\d+) à (\d+) ans$/,(L,m)=>L==="en"?m[1]+"–"+m[2]+" years":m[1]+"–"+m[2]+" سنوات"],
 [/^(\d+) ans et plus$/,(L,m)=>L==="en"?m[1]+"+ years":"أكثر من "+m[1]+" سنوات"],
 /* périodes d'expérience : « nov. 2018 – aujourd’hui », « oct. 2011 – nov. 2018 » */
 [new RegExp("^("+monRe+") (\\d{4}) – (aujourd’hui|(?:"+monRe+") \\d{4})$"),(L,m)=>{
   const mo=k=>MON[k],f=(k,y)=>L==="en"?MEN[mo(k)]+" "+y:MAR[mo(k)]+" "+y;
   let to;if(m[3]==="aujourd’hui")to=L==="en"?"present":"اليوم";else{const q=m[3].split(" ");to=f(q[0],q[1])}
   return f(m[1],m[2])+" – "+to}],
 [new RegExp("^(\\d{1,2}) ("+monRe+") (\\d{4})$"),(L,m)=>L==="en"?m[1]+" "+MEN[MON[m[2]]]+" "+m[3]:m[1]+" "+MAR[MON[m[2]]]+" "+m[3]],
 [/^(.+) \(maquette\)$/,(L,m,T)=>T(m[1])+(L==="en"?" (mockup)":" (نموذج)")],
 [/^Retirer le badge (.+)$/,(L,m,T)=>L==="en"?"Remove the “"+T(m[1])+"” badge":"إزالة شارة «"+T(m[1])+"»"],
 [/^Retirer (.+)$/,(L,m,T)=>L==="en"?"Remove "+T(m[1]):"إزالة "+T(m[1])],
 [/^Modifier l’expérience (.+)$/,(L,m)=>L==="en"?"Edit experience: "+m[1]:"تعديل الخبرة: "+m[1]],
 [/^Supprimer l’expérience chez « (.+) » \?$/,(L,m)=>L==="en"?"Delete your experience at “"+m[1]+"”?":"حذف خبرتك لدى «"+m[1]+"»؟"],
 [/^Supprimer l’expérience (.+)$/,(L,m)=>L==="en"?"Delete experience: "+m[1]:"حذف الخبرة: "+m[1]],
 [/^Supprimer le dossier « (.+) » \?$/,(L,m)=>L==="en"?"Delete the folder “"+m[1]+"”?":"حذف المجلد «"+m[1]+"»؟"],
 [/^Ouvrir le dossier (.+), (\d+) photos?$/,(L,m)=>L==="en"?"Open folder "+m[1]+", "+enN(m[2],"photo","photos"):"فتح المجلد "+m[1]+"، "+arN(m[2],F_PHOTO)],
 [/^Maximum (\d+) dossiers$/,(L,m)=>L==="en"?"Maximum "+m[1]+" folders":"الحد الأقصى "+m[1]+" مجلدات"],
 [/^Ex\. : (.+)$/,(L,m,T)=>(L==="en"?"e.g. ":"مثال: ")+T(m[1])],
 [/^Photo (\d+)$/,(L,m)=>L==="en"?"Photo "+m[1]:"الصورة "+m[1]],
 [/^(.+), photo (\d+) sur (\d+)$/,(L,m)=>m[1]+(L==="en"?", photo ":"، الصورة ")+m[2]+(L==="en"?" of ":" من ")+m[3]],
 [/^Saisissez un numéro à (\d+) chiffres(?: pour (.+) \((.+)\))?, sans l’indicatif\.$/,(L,m,T)=>L==="en"?"Enter a "+m[1]+"-digit number"+(m[2]?" for "+T(m[2])+" ("+m[3]+")":"")+", without the country code.":"أدخل رقمًا من "+m[1]+" أرقام"+(m[2]?" لـ"+T(m[2])+" ("+m[3]+")":"")+" دون المفتاح."],
 [/^Le numéro doit contenir (\d+) chiffres\.$/,(L,m)=>L==="en"?"The number must have "+m[1]+" digits.":"يجب أن يتكوّن الرقم من "+m[1]+" أرقام."],
 [/^Indicatif du pays : (.+) (\+\d+)$/,(L,m,T)=>L==="en"?"Country code: "+T(m[1])+" "+m[2]:"مفتاح البلد: "+T(m[1])+" "+m[2]],
 [/^Les clients de (.+) peuvent déjà vous trouver\. Complétez-le pour recevoir plus d’appels\.$/,(L,m,T)=>L==="en"?"Customers in "+T(m[1])+" can already find you. Complete it to get more calls.":"يمكن لحرفاء "+T(m[1])+" العثور عليك الآن. أكمل ملفك لتتلقى مكالمات أكثر."],
 [/^Choisissez jusqu’à (\d+) badges qui rassurent vos clients\. Ils s’affichent sous votre nom\.$/,(L,m)=>L==="en"?"Choose up to "+m[1]+" badges that reassure your customers. They appear under your name.":"اختر حتى "+m[1]+" شارات تبعث الطمأنينة لدى حرفائك. تظهر تحت اسمك."],
 [/^Vous pourrez ensuite y ajouter jusqu’à (\d+) photos\. La première sert de miniature\.$/,(L,m)=>L==="en"?"You can then add up to "+m[1]+" photos. The first one is used as the thumbnail.":"يمكنك بعد ذلك إضافة حتى "+m[1]+" صور. تُستخدم الأولى كصورة مصغّرة."],
 [/^Supprimer (.+)$/,(L,m,T)=>{const x=T(m[1]);return x===m[1]?null:(L==="en"?"Delete "+x:"حذف "+x)}],
 [/^Client · (.+)$/,(L,m,T)=>(L==="en"?"Customer · ":"حريف · ")+T(m[1])]
];

/* ---------------------------------------------------------------------
   3. MOTEUR
   --------------------------------------------------------------------- */
let LANG="FR";
const HASLET=/[A-Za-zÀ-ÿ]/;
const memo={en:new Map(),ar:new Map()};
function lookup(L,k){return D[L].get(k)}
/* traduit une chaîne normalisée ; renvoie null si rien à traduire */
function trKey(L,k,depth){
 if(!HASLET.test(k))return null;
 const d=lookup(L,k);if(d!==undefined)return d;
 for(const [re,fn] of RULES){const m=re.exec(k);if(m){const r=fn(L,m,x=>trKey(L,x,1)??x);if(r!=null)return r}}
 if((depth||0)>2)return null;
 /* « 41 ans · Gabès, Gabès » : on traduit chaque morceau */
 for(const sep of [" · ",", "]){
  if(k.indexOf(sep)>0){const parts=k.split(sep);let any=false;
   const out=parts.map(p=>{const t=trKey(L,p,(depth||0)+1);if(t!=null&&t!==p)any=true;return t??p});
   if(any)return out.join(sep===", "&&L==="ar"?"، ":sep)}}
 return null;
}
function trText(s,L){
 const lead=/^\s*/.exec(s)[0],trail=/\s*$/.exec(s)[0],core=s.trim();if(!core)return null;
 const k=norm(core);let c=memo[L].get(k);
 if(c===undefined){c=trKey(L,k,0);memo[L].set(k,c===undefined?null:c)}
 return c==null?null:lead+c+trail;
}
const Lc=()=>LANG==="EN"?"en":"ar";
/* zones jamais traduites : barre d'aperçu, admin, annonceur, bannières */
const SKIP_SEL=".tool,#v2adm,[data-pub],.ad,.pb-ad,[data-nt],[contenteditable=true]";
const ATTRS=["placeholder","aria-label","title","alt"];
const skipEl=(el,attr)=>!el||el.nodeType!==1||/^(SCRIPT|STYLE|NOSCRIPT|CODE)$/.test(el.tagName)||(!attr&&el.tagName==="TEXTAREA")||(el.closest&&el.closest(SKIP_SEL));

/* 29/11 : en arabe, un numéro de téléphone garde la même écriture qu'en français (« +216 98 123 456 »)
   mais se place à DROITE, aligné comme son libellé. Le texte est mis dans <span class="v2-tla" dir="ltr">
   et le conteneur passe de droite à gauche (v2-langues.css). Liens tel: et copier-coller inchangés.
   Retour FR / EN : texte d'origine remis. */
const TEL_RE=/^(\s*)(\+\d{1,4})((?:[ \u00a0]\d{1,5})+)(\s*)$/;let TELQ=[];
function telWrap(){
 const q=TELQ;TELQ=[];
 q.forEach(n=>{const p=n.parentNode,m=LANG==="AR"&&p&&TEL_RE.exec(n.data);if(!m)return;
  const s=document.createElement("span");s.className="v2-tla";s.dir="ltr";s.__o=m[2]+m[3];
  s.textContent=m[2]+m[3];p.replaceChild(s,n);if(m[1])s.before(m[1]);if(m[4])s.after(m[4])});
}
function telUnwrap(){document.querySelectorAll(".v2-tla").forEach(s=>{if(s.__o!==undefined)s.replaceWith(s.__o)})}
function doText(n){
 const p=n.parentNode;if(!p||skipEl(p))return;
 if(LANG==="AR"&&!p.closest(".v2-tla")&&TEL_RE.test(n.data)){TELQ.push(n);return}
 if(n.__v!==undefined&&n.data===n.__v)return;      /* déjà traduit par nous */
 n.__v=undefined;n.__o=undefined;
 if(LANG==="FR")return;
 const o=n.data,t=trText(o,Lc());
 if(t!=null&&t!==o){
  if(p.tagName==="OPTION"&&!p.hasAttribute("value"))p.setAttribute("value",o.trim()); /* la valeur reste le français */
  n.__o=o;n.__v=t;n.data=t}
}
function doAttr(el,a){
 if(skipEl(el,1))return;const v=el.getAttribute(a);if(v==null)return;
 const m=el.__a||(el.__a={}),r=m[a];
 if(r&&r.v===v)return;
 m[a]=undefined;
 if(LANG==="FR")return;
 const t=trText(v,Lc());
 if(t!=null&&t!==v){m[a]={o:v,v:t};el.setAttribute(a,t)}
}
function doTree(root){
 if(!root)return;
 if(root.nodeType===3){doText(root);return}
 if(root.nodeType!==1||skipEl(root))return;
 const handleEl=e=>{ATTRS.forEach(a=>{if(e.hasAttribute(a))doAttr(e,a)})};
 handleEl(root);
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:n=>n.nodeType===1&&skipEl(n,1)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
 let n;
 while((n=w.nextNode())){if(n.nodeType===3)doText(n);else handleEl(n)}
 telWrap();
}
/* retour au français : on remet les textes d'origine */
function revertAll(){
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let n;
 while((n=w.nextNode())){
  if(n.nodeType===3){if(n.__v!==undefined){if(n.data===n.__v)n.data=n.__o;n.__v=undefined;n.__o=undefined}}
  else if(n.__a){for(const a in n.__a){const r=n.__a[a];if(r&&n.getAttribute(a)===r.v)n.setAttribute(a,r.o)}n.__a=undefined}
 }
}
let mo=null,busy=false;
function onMut(recs){
 if(LANG==="FR"||busy)return;
 busy=true;
 try{
  for(const r of recs){
   if(r.type==="childList")r.addedNodes.forEach(doTree);
   else if(r.type==="characterData")doText(r.target);
   else if(r.type==="attributes")doAttr(r.target,r.attributeName);
  }
 }finally{telWrap();busy=false}
 mo.takeRecords();
}
function observe(){
 if(mo)return;
 mo=new MutationObserver(onMut);
 mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
}

/* ---------------------------------------------------------------------
   4. BASCULE DE LANGUE + SENS RTL
   --------------------------------------------------------------------- */
function setL(c){
 c=String(c||"FR").toUpperCase();if(c!=="EN"&&c!=="AR")c="FR";
 if(c===LANG&&document.documentElement.dir===(c==="AR"?"rtl":"ltr"))return;
 if(mo)mo.takeRecords();
 revertAll();telUnwrap();LANG=c;
 const h=document.documentElement;
 h.lang=c.toLowerCase();h.dir=c==="AR"?"rtl":"ltr";h.setAttribute("data-lang",c);
 if(c!=="FR"){doTree(document.body)}
 if(mo)mo.takeRecords();
 try{window.dispatchEvent(new CustomEvent("v2lang",{detail:c}))}catch(e){}
}
/* Contrôles MapLibre (zoom, crédits, carte) : textes posés par la bibliothèque en anglais → traduits ici dans les 3 langues */
const MLT={fr:{in:"Zoom avant",out:"Zoom arrière",at:"Afficher les crédits",map:"Carte"},en:{in:"Zoom in",out:"Zoom out",at:"Toggle attribution",map:"Map"},ar:{in:"تكبير",out:"تصغير",at:"إظهار المصادر",map:"خريطة"}};
function mlFix(){
 const t=MLT[LANG.toLowerCase()]||MLT.fr,set=(sel,v)=>document.querySelectorAll(sel).forEach(e=>{if(e.getAttribute("aria-label")!==v){e.setAttribute("aria-label",v)}if(e.hasAttribute("title")&&e.title!==v)e.title=v});
 set(".maplibregl-ctrl-zoom-in",t.in);set(".maplibregl-ctrl-zoom-out",t.out);set(".maplibregl-ctrl-attrib-button",t.at);set("canvas.maplibregl-canvas",t.map);
}
let mlT=0;new MutationObserver(()=>{if(mlT)return;mlT=setTimeout(()=>{mlT=0;mlFix()},60)}).observe(document.body,{childList:true,subtree:true});
window.addEventListener("v2lang",mlFix);mlFix();
observe();
/* V1 : setLang(c) change déjà les bannières ; on y ajoute la traduction de la page */
if(typeof window.setLang==="function"){
 const _s=window.setLang;
 window.setLang=function(c){const r=_s.apply(this,arguments);setL(c);return r};
}
window.V2LANG={addName:(lat,ar)=>{if(lat&&ar){D.ar.set(norm(lat),ar);memo.ar.clear()}},
 /* 29/11 : texte libre FR + AR saisi par l'artisan. ar vide = on retire l'arabe (le français s'affiche). */
 setAr:(lat,ar)=>{const k=norm(lat||"");if(!k)return;ar=String(ar||"").trim();if(ar)D.ar.set(k,ar);else D.ar.delete(k);memo.ar.clear()},
 arOf:lat=>D.ar.get(norm(lat||""))||"",set:setL,get:()=>LANG,tr:(s,L)=>trText(s,L==="AR"||L==="ar"?"ar":"en"),dict:D,
 metiers:METIERS,metier:(v,L)=>{const m=METIERS.find(x=>x[0]===v||norm(x[1])===norm(v||""));if(!m)return v;const i={FR:1,EN:2,AR:3}[(L||LANG).toUpperCase()]||1;return m[i]}};
})();
