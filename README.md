# FindMyCampus
A university Lost & Found application, built as a real React/Vite project. Arabic RTL interface, responsive design, 23 fictional reports, real item photos (phone photos from Wikimedia Commons, see Photo credits) and detailed campus locations (building, floor, room).

**Live site:** https://findmycampus-iota.vercel.app

## Features
- Home statistics bar: the total number of reports, then the number of reports in each category.
- Search bar with a built-in category dropdown (home page and Browse page).
- Browse filters: status, campus location, date and sort order.
- Report lost or found items with a photo and the building, floor and room.
- Smart matching between lost and found reports.
- Found reports can pin the exact place on a map (optional). The item page then shows a "عرض الموقع على الخريطة" button that opens the map in a popup, with a button to open the spot in Google Maps.
- Lost reports must say whether the reporter is male or female (ذكر / أنثى).
- Statistics page (الإحصائيات): who loses items more often, males or females, with percentages and a breakdown by category.
- My Reports: edit, delete and mark an item as returned.
- When an item is marked as returned, the owner records who received it: name, gender, Saudi mobile number and receipt date. Only the report owner sees these details.
- The "contact the reporter" message changes with the item status (lost, found or returned).

## Team
- Anas Ibrahim Azib (2339571): map location for found reports.
- Abdullah Aljadani (2342239): reporter gender and the gender statistics page.
- Ali Alsuhaimi (2338607): home statistics bar with a count per category.

Each change in the code is marked with a comment naming its author and student ID, for example `// Abdullah Aljadani (2342239): ...`. The project report, with code and UI screenshots, is in report/FindMyCampus_Project_Report.docx.

## Quick start
Install Node.js 20.19+ or 22.12+ (a current LTS is recommended). Clone the repository, open the folder in VS Code, then open Terminal:
```bash
git clone https://github.com/Abdullah-Aljadani/FindMyCampus.git
cd FindMyCampus
npm install
npm run dev
```
Open the localhost address shown by Vite (usually http://localhost:5173).
```bash
npm test
npm run build
npm run preview
```
Do not open index.html directly: Vite compiles JSX and serves the application.

## Structure
- index.html: HTML document, metadata, root element.
- vercel.json: sends every path to index.html so deep links work on Vercel.
- src/main.jsx: mounts React and configures BrowserRouter.
- src/App.jsx: routes, reports state, notifications and layout.
- src/components/: reusable navigation, footer, cards, search, statistics bars (Stats, and CategoryStats on the home page), dialogs, toast.
- src/components/Map.jsx: Leaflet map view, the location picker popup and the map field of the report form.
- src/pages/: Home, Browse, Report (also Edit), Details, MyReports (also the returned-item form), Statistics, About, NotFound.
- src/hooks/useReports.js: fetches seed reports, reads and writes LocalStorage, carries the user's own reports over from older storage keys.
- src/utils/items.js: categories, buildings with their floors and rooms, place labels, status, statistics, gender statistics, filters and sort.
- src/utils/itemMatching.js: transparent weighted similarity.
- src/utils/validation.js: validates the report form and the returned-item form, normalizes Saudi mobile numbers and compresses uploaded photos.
- src/styles/: global, components, pages and responsive CSS.
- public/data/items.json: 23 fictional seed reports.
- public/images/: real item photos (JPEG, 900px wide), credited below.
- tests/: Node unit tests.

## How the technologies work together
HTML defines the document and mount point. React generates semantic HTML using JSX and reusable components. CSS applies the visual identity and responsive grid. JavaScript handles data, validation, filtering, events and asynchronous fetch. Vite bundles the modules, React Router changes pages without full reloads, Lucide provides icons, Framer Motion animates component entry, Leaflet draws the maps. All libraries are npm dependencies rather than CDN scripts.

## Data flow
App loads useReports once. The hook reads LocalStorage; when the storage key is missing, it fetches public/data/items.json and saves it. App passes the array and save function to each page. A form builds a report, validates it, then saves a new array. React state updates and the dashboard, directory and statistics rerender. The edit and delete operations create new arrays with map and filter. The save function first writes the full array, then updates state; if storage fails it reports an error instead of pretending success. Uploaded images use FileReader, Image and canvas to resize/compress before being stored as a data URL.
User identity is the fixed local demonstration ID. There is no account login, server database or real email delivery service. The contact button opens the user's mail or phone application. Demo contacts are fictional. No data is shared between different browsers/devices. Clear the key findmycampus-reports-ar-v5 in browser developer tools to reset demo data.
The storage key moved from v3/v4 to v5 when the demo reports gained genders. On the first load with the new key, the demo reports are fetched again, the user's own reports are copied over from the newest older key, and the older keys are removed.

## Returned items
Pressing "تمت الاستعادة" in My Reports opens a form for the receiver's name, gender ("جنس المستلم", required), mobile number and receipt date. The number is typed after a fixed +966 prefix. It is accepted as 05XXXXXXXX, 5XXXXXXXX, +9665XXXXXXXX or 009665XXXXXXXX (Arabic digits also work) and stored as +9665XXXXXXXX. The data is saved on the report as `returnedTo: { name, gender, phone, date }`. It appears under the report in My Reports and in a box on the item page, only for the report owner. Older returned reports get an "إضافة المستلم" button, and the details can be edited later from "بيانات المستلم". Like every other report, this data stays in the browser where it was entered.

## Campus locations
Each report stores the building in `location` plus an optional `floor` and `spot`. Buildings are configured in src/utils/items.js:
- كلية الحاسبات وتقنية المعلومات, كلية الهندسة, كلية العلوم: الدور الأرضي (rooms L0-1 to L0-20), الدور الأول (H1-1 to H1-20), الدور الثاني (H2-1 to H2-20). Each floor also offers الممرات and المصلى.
- المكتبة المركزية: floors only, no classrooms.
- Other places (مركز الطلاب، الصالة الرياضية، ...): building only.
Floor and spot are optional in the report form. Filters and matching use the building; the text search also matches floor and room.

## Map location
When the report type is "عثرت على غرض", the form shows a map field above the description. Pressing "تحديد الموقع على الخريطة" opens a popup where the user can search for a place, use the device location ("موقعي الحالي"), or tap the map; the blue pin can be dragged. After confirming, the form shows a small map with the pin, plus "تغيير الموقع" and "إزالة". The point is saved on the report as `coords: { lat, lng }` and is dropped if the report is switched to lost.
No API key or account is needed: map tiles come from OpenStreetMap, search uses the public Nominatim service (one search per button press, as its usage policy asks), and "فتح في خرائط Google" is a plain Google Maps link. The map opens on King Abdulaziz University by default; change `CAMPUS_CENTER` in src/utils/items.js for another campus.

## Gender statistics
A lost report has a required "الجنس" field (ذكر / أنثى) in the contact section of the form, saved as `gender: 'male' | 'female'`. Found reports do not ask for it. The item page shows the gender of the item's owner: the reporter of a lost item, or the receiver of a returned found item.
The Statistics page (/statistics, "الإحصائيات" in the navigation bar and the footer) is calculated by `genderStatistics()` in src/utils/items.js. It counts lost reports only, whether still lost or already returned, by the reporter's gender. Reports without a gender are left out of the percentages. The page shows a one-line finding (which gender loses more and by how many percentage points), the two percentages with a proportion bar, a table by category, and notes such as the category each gender loses most. It updates as soon as reports are added or returned. With the demo data, 6 of the 9 lost reports are from males (67%) and 3 from females (33%).

## Home statistics bar
The home page shows the total number of reports, then the number of reports in each of the seven categories (`CategoryStats` in src/components/UI.jsx). On wide screens the eight figures sit on one row; up to 1000px they wrap to four per row, and up to 760px to two per row. My Reports still uses the original bar (total, lost, found, returned) for the user's own reports.

## Matching algorithm
Compare opposite report types, excluding returned candidates and the current report. Add 30 points for the same category, 20 for the same location, 25 for a common title word, 15 for a shared description keyword longer than 3 characters, and 10 for dates within seven days. Sort descending and display up to four candidates scoring at least 45. The score is a heuristic, not AI or proof of ownership.

## Demonstration
1. Home: explain the statistics bar (the total, then a count per category), then pick a category in the search bar and press بحث.
2. Browse: search سماعات, choose موجود and المكتبة المركزية. Then search L0-7 to find a report by room code.
3. Open سماعات لاسلكية, show potential matches and contact dialog.
4. Create a lost item (choose ذكر or أنثى) or a found item (pin it on the map) with a small image, valid date and email.
5. Refresh to demonstrate persistence.
6. My reports: edit it, mark it returned (enter the receiver's name, gender and a mobile number such as 0551234567) and show the receiver details on the item page, then delete it after confirmation.
7. Statistics: show who loses more, males or females, and how the figures change after adding a lost report.
8. Resize for mobile and show the Help page.

## Deployment
The site is hosted on Vercel and connected to this GitHub repository:
- Every push to `main` builds and publishes the live site automatically.
- Every other branch and every Pull Request gets its own preview link, which Vercel posts on the Pull Request.
- A ✓ or ✗ next to a commit on GitHub shows whether the build passed.

Team workflow: run `npm test` and `npm run build` before pushing. For larger changes, work on a branch, open a Pull Request, check the preview link, then merge into `main`.

The production output is dist/. vercel.json sends unknown paths to index.html so React Router can resolve deep links. The configuration assumes deployment at the domain root. LocalStorage does not provide authentication, access control or shared multi-user data; a production deployment would need a backend, database, accounts, private contact handling and secure image storage.

## Photo credits
Item photos are real, everyday photographs of objects (no people) taken with mobile phones, from Wikimedia Commons, resized to 900px wide. Each is used under the license shown; photos under CC BY-SA remain under that license.
- bag.jpg: "A school Bag.jpg" by Manhyia, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:A_school_Bag.jpg
- bottle.jpg: "Niksun stainless steel water bottle.jpg" by Jonathan Schilling, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Niksun_stainless_steel_water_bottle.jpg
- calculator.jpg: "Ohio Graduation Test Senario SC-121 scientific calculator (53917379468).jpg" by Dan Keck, CC0, https://commons.wikimedia.org/wiki/File:Ohio_Graduation_Test_Senario_SC-121_scientific_calculator_(53917379468).jpg
- cap.jpg: "Cornell University baseball cap.jpg" by Jonathan Schilling, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Cornell_University_baseball_cap.jpg
- car-keys.jpg: "Car Keys 1.jpg" by Gaurav Dhwaj Khadka, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Car_Keys_1.jpg
- charger.jpg: "Onn 65W Laptop Charger with 10 Interchangeable Tips, 10 ft Cord, Gray.jpg" by 매일 누군가가 도둑맞을 때마다, CC0, https://commons.wikimedia.org/wiki/File:Onn_65W_Laptop_Charger_with_10_Interchangeable_Tips,_10_ft_Cord,_Gray.jpg
- earbuds.jpg: "Fifth-generation AirPods in their charging case.jpg" by Cheeseburgahhh, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Fifth-generation_AirPods_in_their_charging_case.jpg
- glasses.jpg: "Glasses black.jpg" by عدنان حليم, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Glasses_black.jpg
- headphones.jpg: "Headphones on desk.jpg" by Lirazelf, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Headphones_on_desk.jpg
- keys.jpg: "Various keys on keyring.jpg" by Pittigrilli, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Various_keys_on_keyring.jpg
- laptop.jpg: "Macbook Air 2020 (M1).jpg" by Jelican9, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Macbook_Air_2020_(M1).jpg
- lunch-box.jpg: "Box-veggies-and-two-apples.jpg" by Hay Kranen, CC0, https://commons.wikimedia.org/wiki/File:Box-veggies-and-two-apples.jpg
- mouse.jpg: "Computer mouse 1 2015-02-28.JPG" by FASTILY, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Computer_mouse_1_2015-02-28.JPG
- notebook.jpg: "Small blue notepad - 8 x 11 cm - D.jpg" by Fructibus, CC0, https://commons.wikimedia.org/wiki/File:Small_blue_notepad_-_8_x_11_cm_-_D.jpg
- pencil-case.jpg: "Astuccio scolastico.jpg" by Maupao70, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Astuccio_scolastico.jpg
- sports-bag.jpg: "Sports bag Lincs Schools F.A.jpg" by Magicman0361, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Sports_bag_Lincs_Schools_F.A.jpg
- tablet.jpg: "Samsung Tablet Case.jpg" by Wiki.cullin, CC BY 4.0, https://commons.wikimedia.org/wiki/File:Samsung_Tablet_Case.jpg
- usb.jpg: "USB flash drive, 1TB.jpg" by EU+Mexico, CC0, https://commons.wikimedia.org/wiki/File:USB_flash_drive,_1TB.jpg
- wallet.jpg: "An old wallet with brown color.jpg" by Pauloleong2002, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:An_old_wallet_with_brown_color.jpg

## Testing
See TESTING.md for verified checks and limitations. See PRESENTATION.md for the speaking script and professor questions.

## النسخة العربية
جميع صفحات الموقع والبلاغات الافتراضية والأزرار ورسائل الخطأ باللغة العربية مع اتجاه RTL. بقيت أسماء المتغيرات والمكتبات بالإنجليزية لتسهيل قراءة الكود وشرح التقنيات. تستخدم هذه النسخة مفتاح تخزين منفصلًا لتجنب خلط البيانات الإنجليزية القديمة بالعربية.
