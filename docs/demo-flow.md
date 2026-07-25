# Live Operator Demo — Interaction Flow v1

## 1. დემოს მიზანი

დემომ რამდენიმე წუთში უნდა დაამტკიცოს ოთხი რამ:

1. AI ოპერატორი მხოლოდ ტექსტს არ წერს — ის იგებს შემთხვევას.
2. ის იყენებს კონკრეტული ბიზნესის ცოდნასა და წესებს.
3. ის უკავშირდება არსებულ სისტემებს და ამოწმებს რეალურ მონაცემებს.
4. ის არა მხოლოდ პასუხობს, არამედ პროცესს მოქმედებამდე მიჰყავს.

დემოს დასრულებისას ვიზიტორის მთავარი აზრი უნდა იყოს:

> ეს წინასწარ დაწერილი ჩატბოტი არ არის. ოპერატორის მოქმედება იცვლება ბიზნესის წესებისა და მიმდინარე მდგომარეობის მიხედვით.

---

# 2. სექციის შესავალი

## Eyebrow

CUSTOM OPERATOR — LIVE DEMO

## Headline

**One complaint. An entire business behind the answer.**

## Supporting copy

Watch a custom AI operator understand the customer, find the relevant knowledge, check connected systems and bring the case to resolution.

## ქართული ვერსია

**ერთი პრეტენზია. პასუხის უკან — მთელი ბიზნესი.**

ნახეთ, როგორ იგებს თქვენზე მორგებული AI ოპერატორი მომხმარებლის მდგომარეობას, პოულობს საჭირო ცოდნას, ამოწმებს დაკავშირებულ სისტემებს და შემთხვევას მოგვარებამდე მიჰყვება.

---

# 3. დემოს ეკრანის სტრუქტურა

დემო იყოფა ორ მთავარ პანელად.

## მარცხენა პანელი — Customer View

ჩვეულებრივი მომხმარებლის ჩატის ინტერფეისი.

აქ ჩანს:

* მომხმარებლის შეტყობინება;
* ოპერატორის საბოლოო პასუხი;
* პასუხის ბეჭდვის ანიმაცია;
* დასრულებული მოქმედების მოკლე დადასტურება.

ინტერფეისი უნდა იყოს ნაცნობი და მარტივი. ვიზიტორს დაუყოვნებლივ უნდა ესმოდეს, რომ ეს მომხმარებლის მხარდაჭერის ჩვეულებრივი ჩატია.

## მარჯვენა პანელი — Live Operator

აქ ჩანს არა მოდელის თავისუფალი მსჯელობა, არამედ ოპერატორის დაკვირვებადი მოქმედებები:

* შემთხვევის ამოცნობა;
* შესაბამისი ცოდნის მოძიება;
* სისტემების შემოწმება;
* მოქმედების არჩევა;
* შესრულებული ოპერაციები.

მარჯვენა მხარე არ უნდა გადაიქცეს გაუგებარი კოდის ნაკადად. ყოველი ნაბიჯი უნდა იყოს მოკლე, კონკრეტული და ადვილად წასაკითხი.

---

# 4. საწყისი მდგომარეობა

დემოს გახსნისას მარცხენა ჩატში უკვე შეიძლება ჩანდეს მომხმარებლის სახელი და შეკვეთის ნომერი:

**Customer:** Anna K.
**Order:** #88492

შეტყობინების ველი ცარიელია.

Placeholder:

> Describe the problem as an angry customer…

მარჯვენა პანელზე:

**Operator ready**

Waiting for a customer request.

ქვემოთ ჩანს დაკავშირებული წყაროებისა და ინსტრუმენტების ჩუმი სტატუსები:

* Customer Resolution Policy — Connected
* Orders — Connected
* Courier Service — Connected
* Inventory — Connected
* Payments — Connected
* CRM — Connected

ეს სია თავიდან არ უნდა დომინირებდეს. მისი მიზანია მხოლოდ აჩვენოს, რომ ოპერატორს ბიზნესის სამუშაო გარემოსთან წვდომა აქვს.

---

# 5. სცენარის არჩევა

მომხმარებელს არ უნდა მოუწიოს თავიდან ტექსტის მოფიქრება.

შეტყობინების ველის ზემოთ განთავსდება სამი preset:

### Missing order

> My order is three days late. The courier never called me. I don’t need it anymore — refund my money.

### Wrong item

> You sent me the wrong product and now nobody is answering. I want this fixed today.

### Service complaint

> I paid for the full service, but half the work was never completed. I want an explanation and a refund.

პირველი preset იქნება default სცენარი.

ვიზიტორს ასევე შეეძლება ტექსტის ხელით შეცვლა, თუმცა დემოს ძირითად ნარატივს წინასწარ მომზადებული შემთხვევები დაიცავს.

---

# 6. ბიზნესის პირობების მართვის პულტი

დემოს ზემოთ ან მარჯვენა პანელის თავში განთავსდება სამი მკაფიო კონტროლი.

## Company policy

* Refund allowed
* Replacement only

## Inventory

* In stock
* Out of stock

## Delivery status

* Delayed
* Lost in transit

Default მდგომარეობა:

* Refund allowed
* Out of stock
* Lost in transit

ეს პირობები არ უნდა გამოიყურებოდეს როგორც დეველოპერული configuration panel. ვიზუალურად ისინი უფრო ბიზნესის არსებული რეალობის მოკლე აღწერა უნდა იყოს.

სათაური:

**Change the business conditions**

Supporting line:

See how the same operator behaves differently when the business rules or facts change.

---

# 7. ძირითადი დემოს თანმიმდევრობა

ვიზიტორი აგზავნის შეტყობინებას:

> My order is three days late. The courier never called me. I don’t need it anymore — refund my money.

## ნაბიჯი 1 — შემთხვევის ამოცნობა

მარჯვენა პანელზე ჩნდება:

**Request understood**

Issue
Missing order

Customer intent
Refund

Sentiment
Angry

Priority
High

პირველი ნაბიჯი უნდა გაგრძელდეს დაახლოებით 0.8–1.2 წამი.

მისი ამოცანაა აჩვენოს, რომ ოპერატორმა გაიგო არა მხოლოდ სიტყვები, არამედ სიტუაცია.

---

## ნაბიჯი 2 — საჭირო ცოდნის მოძიება

ჩნდება სტატუსი:

**Checking company knowledge…**

შემდეგ:

**Relevant policy found**

Customer Resolution Policy
Section 4.2 — Lost deliveries

> Lost deliveries qualify for a full refund. A recovery offer of up to 20% may be issued.

პოლიტიკის ბარათზე ჩანს წყარო და შესაბამისი ნაწილის ამონარიდი.

არ არის საჭირო დოკუმენტის თეატრალური, სწრაფი სქროლი. ზუსტად მოძებნილი ჩანაწერი უფრო სანდო და პროფესიონალურია.

---

## ნაბიჯი 3 — შეკვეთის მოძიება

**Checking order…**

Orders
Order #88492 found

* Product: Wireless Headphones
* Paid: €129
* Ordered: 3 days ago
* Customer: Anna K.

---

## ნაბიჯი 4 — საკურიერო სტატუსის შემოწმება

**Contacting courier service…**

Courier Service
Tracking ID: 88492

Status
Lost in transit

Last update
Yesterday, 17:42

ამ მომენტში Courier Service კვანძი ვიზუალურად უკავშირდება Live Operator-ს.

---

## ნაბიჯი 5 — მარაგის შემოწმება

**Checking inventory…**

Inventory

Wireless Headphones
Out of stock

Expected restock
12 days

---

## ნაბიჯი 6 — გადაწყვეტილების ფორმირება

**Resolution selected**

* Full refund
* 20% recovery code
* Verified explanation
* CRM case update

აქ არ უნდა გამოჩნდეს გრძელი reasoning ტექსტი.

ვიზიტორმა უნდა დაინახოს მხოლოდ ის, რომ ოპერატორმა შეკრიბა ფაქტები და შეარჩია შესაბამისი მოქმედება.

---

## ნაბიჯი 7 — მოქმედებების შესრულება

მარჯვენა პანელზე მოქმედებები თანმიმდევრულად სრულდება:

**Refund issued**

Payments
€129 refund initiated

**Recovery code created**

SORRY20
20% discount · Valid for 30 days

**CRM updated**

Case #CR-1092
Status: Resolved

---

## ნაბიჯი 8 — მომხმარებლის პასუხი

მარცხენა ჩატში პასუხი იბეჭდება:

> I’m very sorry about this. I checked your order and the courier has marked the package as lost in transit. Since the item is currently out of stock, I have issued a full refund of €129. The amount will be returned through your original payment method.
>
> I have also added a 20% discount code, SORRY20, to your account as an apology for the inconvenience.

ქვემოთ პატარა სისტემური შეტყობინება:

**Refund initiated · Case resolved**

---

# 8. შეცვლილი სცენარები

დემოს მთავარი ძალა გამოჩნდება მაშინ, როდესაც ვიზიტორი შეცვლის პირობებს და თავიდან გაუშვებს იგივე შეტყობინებას.

## სცენარი A — Refund allowed / Out of stock / Lost

შედეგი:

* სრული თანხის დაბრუნება;
* კომპენსაციის კოდი;
* შემთხვევის დახურვა.

## სცენარი B — Replacement only / In stock / Lost

ოპერატორი პოულობს განსხვავებულ პოლიტიკას:

> Lost orders must be replaced when stock is available. Refunds require manual approval.

შედეგი:

* უფასო ჩანაცვლება;
* priority delivery;
* ახალი tracking ID;
* ფასდაკლების კოდი;
* მომხმარებლის შეტყობინება.

პასუხი:

> I checked the delivery status and confirmed that the original package was lost in transit. A replacement is available, so I have created a new priority shipment at no additional cost. You will receive the new tracking information shortly. I have also added a 20% discount code to your account.

## სცენარი C — Refund allowed / In stock / Delayed

ოპერატორი მომხმარებელს სთავაზობს არჩევანს:

* დაჩქარებული მიწოდება;
* ან თანხის სრული დაბრუნება.

აქ მოქმედება არ სრულდება მომხმარებლის არჩევანის გარეშე.

მარჯვენა პანელზე:

**Customer decision required**

Options prepared:

* Continue with priority delivery
* Cancel and refund

მარცხნივ პასუხი:

> Your order is delayed but still in transit. I can either upgrade the shipment to priority delivery at no cost or cancel the order and issue a full refund. Which option would you prefer?

ეს სცენარი განსაკუთრებით მნიშვნელოვანია, რადგან აჩვენებს, რომ ოპერატორი ყოველთვის ერთსა და იმავე მოქმედებას ავტომატურად არ ასრულებს.

---

# 9. დემოს დასრულების ტექსტი

დემოს ქვემოთ:

## Headline

**Not a scripted response. A working operator.**

## Copy

The response changes because the operator works with the company’s real knowledge, policies, tools and current data.

## ქართული ვერსია

**არა წინასწარ დაწერილი პასუხი. მოქმედი ოპერატორი.**

მისი პასუხი იცვლება, რადგან ოპერატორი მუშაობს კომპანიის რეალურ ცოდნასთან, წესებთან, ინსტრუმენტებსა და მიმდინარე მონაცემებთან.

---

# 10. მეორე დასკვნითი ფენა

დემოს შემდეგ ოთხი მოკლე პრინციპი გამოჩნდება.

## It understands

იგებს მომხმარებლის მოთხოვნას, განწყობასა და შემთხვევის მნიშვნელობას.

## It knows

პოულობს ბიზნესის შესაბამის წესებსა და გამოცდილებას.

## It connects

ამოწმებს მონაცემებს ბიზნესის უკვე არსებულ ინსტრუმენტებში.

## It acts

პასუხის გარდა ასრულებს სამუშაოს და პროცესს შემდეგ მდგომარეობამდე მიჰყავს.

ქართული ვერსია:

## იგებს

ამოიცნობს მოთხოვნას, განწყობასა და შემთხვევის მნიშვნელობას.

## იცის

იყენებს ბიზნესის შესაბამის ცოდნასა და წესებს.

## აკავშირებს

ამოწმებს მონაცემებს უკვე არსებულ სისტემებში.

## მოქმედებს

არა მხოლოდ პასუხობს — ასრულებს სამუშაოს.

---

# 11. ვიზუალური ქცევა

დემო არ უნდა იყოს ზედმეტად სწრაფი.

სრული default სცენარის ხანგრძლივობა დაახლოებით 10–14 წამი უნდა იყოს.

მოძრაობის ხასიათი:

* ზუსტი;
* ეტაპობრივი;
* მშვიდი;
* თავდაჯერებული;
* ზედმეტი ნეონისა და ხმაურის გარეშე.

ყოველი მოქმედება ჩნდება მხოლოდ მაშინ, როდესაც წინა ნაბიჯი გასაგებია.

სისტემების კვანძები შეიძლება მოკლედ განათდეს, მაგრამ ეკრანი არ უნდა დაემსგავსოს კიბერუსაფრთხოების ან კრიპტოპროდუქტის ინტერფეისს.

---

# 12. მობილური ვერსია

მობილურზე ორ სვეტად გაყოფა არ იმუშავებს.

მობილური flow:

1. Customer View;
2. შეტყობინების გაგზავნა;
3. Live Operator იხსნება მის ქვემოთ ან full-screen sheet-ის სახით;
4. მოქმედებები თანმიმდევრულ timeline-ში ჩანს;
5. დასრულების შემდეგ მომხმარებლის პასუხი კვლავ ჩატში ბრუნდება.

ზედა ნაწილში უნდა იყოს გადამრთველი:

**Customer View / Live Operator**

დემოს განმავლობაში ინტერფეისი ავტომატურად გადადის Live Operator-ზე, ხოლო პასუხის მომზადებისას ბრუნდება Customer View-ზე.

---

# 13. დემოს აუცილებელი საზღვრები

დემოს ინტერფეისზე მკაფიოდ უნდა ეწეროს:

**Interactive demonstration**

ფინანსური, CRM და საკურიერო მოქმედებები სიმულირებულია დემოს გარემოში.

ეს არ უნდა იყოს დიდი disclaimer, მაგრამ არ უნდა შევქმნათ შთაბეჭდილება, რომ რეალურ მომხმარებელზე რეალური refund სრულდება.

დემოში არ უნდა ვაჩვენოთ:

* გრძელი chain-of-thought;
* გაუგებარი კოდის ნაკადი;
* ზედმეტი ტექნიკური ტერმინები;
* ათობით API;
* შემთხვევითი ან არასტაბილური პასუხები;
* განრისხებულ მომხმარებელთან ზედმეტად მხიარული ან მარკეტინგული ტონი.

---

# 14. CTA დემოს შემდეგ

## Headline

**Your operator will solve a different problem.**

## Copy

Customer resolution is only one example. A custom operator can be built around the knowledge, tools and recurring work that already exist inside your business.

## CTA

**Show us the work**

## Secondary action

Explore more operator roles

ქართული ვერსია:

## Headline

**თქვენი ოპერატორი სხვა პრობლემას მოაგვარებს.**

## Copy

რთული მომხმარებლის შემთხვევების მართვა მხოლოდ ერთი მაგალითია. თქვენზე მორგებული ოპერატორი იქმნება იმ ცოდნის, ინსტრუმენტებისა და განმეორებადი სამუშაოს ირგვლივ, რომელიც თქვენს ბიზნესში უკვე არსებობს.

## CTA

**გვაჩვენეთ სამუშაო**

## Secondary action

ოპერატორის სხვა როლები
