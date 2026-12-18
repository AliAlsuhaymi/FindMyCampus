# نص العرض الجامعي (English)
Good morning. Our project is FindMyCampus, a campus lost and found web application. The problem is that students often lose items and have no central place to search or report them. Our solution provides a homepage, searchable directory, reporting form, item details, personal dashboard and help page.
We use HTML for the entry document, CSS for responsive design, JavaScript for filtering, validation and matching, and React for reusable components and state. Vite runs and builds the project. React Router provides navigation without reloading the page.
When the application starts, it reads LocalStorage. If no reports exist, it asynchronously fetches our demonstration JSON file. Users can create, edit, delete and mark their reports as returned. A simple weighted matching function suggests possible matches based on the item name, category, location, description and date.
This is a local university demonstration, not a shared production database. A future version could add authentication, a backend and secure messaging. Thank you.

# أسئلة المناقشة وإجاباتها
1. What is the problem? — Students need one organized place to find or report campus belongings.
2. Why React? — Reusable components and automatic rendering when the state changes.
3. What is JSX? — JavaScript syntax that lets us describe interface elements similar to HTML.
4. What is a component? — A reusable function that returns UI.
5. What are props? — Inputs passed from a parent component to a child.
6. What is state? — Data that changes over time and causes React to rerender.
7. What does useState do? — Creates a state variable and its update function.
8. What does useEffect do? — Performs side effects such as loading data or scrolling after navigation.
9. Why Vite? — It runs the development server and produces optimized production files.
10. What is React Router? — A library connecting URLs to React pages.
11. How do dynamic routes work? — /item/:id provides the ID through useParams; find locates its report.
12. What is LocalStorage? — Browser storage for strings that persists across refreshes.
13. Why JSON.stringify and JSON.parse? — Convert arrays to strings for storage and restore their structure.
14. What is Fetch API? — A browser API for asynchronous HTTP requests; we fetch the seed JSON.
15. Why async/await? — It makes asynchronous operations easier to read and handle.
16. What is CRUD? — Create, Read, Update and Delete.
17. How does search work? — filter checks lowercase title and description against the query.
18. How do combined filters work? — All selected conditions must be true for an item to appear.
19. How are statistics calculated? — Count reports by their current status using filter.
20. How does matching work? — Assign weighted points for similarities and rank the results.
21. Is matching artificial intelligence? — No, it is a simple deterministic scoring algorithm.
22. How are images uploaded? — FileReader reads the file, canvas compresses it, and LocalStorage saves its data URL.
23. How do you validate fields? — JavaScript checks required values, dates, contact format and file type/size.
24. Why use CSS Grid and Flexbox? — Grid creates card columns; Flexbox aligns controls and navigation.
25. How is the UI responsive? — Media queries change layout and enable a mobile menu.
26. Why use map and filter? — map creates updated arrays or renders lists; filter selects or removes reports.
27. Why use unique IDs? — To identify each report unambiguously for routing, editing and deletion.
28. What happens if storage is full? — The save function catches the error and displays a warning.
29. Does the app work across different devices? — No, each browser has its own storage; a backend is required.
30. What would you improve? — Add real authentication, shared database, verified claims and secure messages.

## نص عرض بالعربية
السلام عليكم. مشروعنا منصة FindMyCampus لاستعادة المفقودات داخل الجامعة. تتيح للطلاب الإبلاغ عن الأغراض المفقودة أو الموجودة والبحث عنها وإدارة البلاغات. استخدمنا HTML لبنية الصفحة وCSS للتصميم المتجاوب وJavaScript لمعالجة البيانات وReact لبناء المكونات وإدارة الحالة. يستخدم المشروع Fetch API لتحميل البيانات التجريبية وLocalStorage لحفظ التعديلات في المتصفح. كما أضفنا نظام مطابقة يعتمد على التصنيف والموقع والكلمات والتاريخ. المنصة نسخة جامعية محلية وليست قاعدة بيانات مشتركة. شكرًا لكم.
