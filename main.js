إنشاء مصفوفة الطلاب
let studentsList = [];

// 2. إنشاء Class الطالب
class Student {

    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    // Setters
    set grade1(value) {
        this.#grade1 = this.validateGrade(value, "الدرجة الأولى");
    }

    set grade2(value) {
        this.#grade2 = this.validateGrade(value, "الدرجة الثانية");
    }

    set grade3(value) {
        this.#grade3 = this.validateGrade(value, "الدرجة الثالثة");
    }

    set attendance(value) {
        this.#attendance = this.validateGrade(value, "الحضور");
    }

    // التحقق من صحة الدرجات
    validateGrade(value, fieldName) {
        if (value === "" || value === null ||
            value === undefined) {
            throw new Error(fieldName + " مطلوب");
        }

        let number = Number(value);

        if (!Number.isFinite(number) || number < 0 || number > 100) {
            throw new Error(fieldName + " يجب أن تكون من 0 إلى 100");
        }

        return number;
    }

    // Getters
    get grade1() {
        return this.#grade1;
    }

    get grade2() {
        return this.#grade2;
    }

    get grade3() {
        return this.#grade3;
    }

    get attendance() {
        return this.#attendance;
    }

    // حساب متوسط الدرجات
    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

// 3. ربط عناصر HTML مع JavaScript
const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const studentsListElement = document.getElementById("studentsList");
const errorMessage = document.getElementById("errorMessage");
const mercyReport = document.getElementById("mercyReport");

// منع عرض أكواد HTML مدخلة كأنها عناصر
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}

// 4. إضافة طالب جديد
addStudentBtn.addEventListener("click", function() {

    try {
        const name = studentName.value.trim();

        if (name === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        const student = new Student(
            name,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        errorMessage.textContent = "";
        errorMessage.className = "mt-3";

        // عرض الطلاب باستخدام Map
        studentsListElement.innerHTML = studentsList.map(function(student, index) {
            return `
                <li class="list-group-item">
                    <strong>${index + 1} - ${escapeHTML(student.name)}</strong>
                    <br>
                    الدرجة الأولى: ${student.grade1}
                    | الدرجة الثانية: ${student.grade2}
                    | الدرجة الثالثة: ${student.grade3}
                    <br>
                    الحضور: ${student.attendance}%
                    | المتوسط: ${student.average.toFixed(2)}
                </li>
            `;
        }).join("");

        // تفريغ الحقول بعد الإضافة
        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";a

        attendance.value = "";

    } catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.className = "mt-3 text-danger";
    }

});

// 5. تفعيل لجنة الرأفة
mercyBtn.addEventListener("click", function() {

    // Filter: اختيار الطلاب الذين متوسطهم من 40 إلى 49
    const eligibleStudents = studentsList.filter(function(student) {
        return student.average >= 40 && student.average <= 49;
    });

    // Map: إضافة 5 درجات للمتوسط
    const studentsAfterMercy = eligibleStudents.map(function(student) {
        return {
            name: student.name,
            oldAverage: student.average,
            newAverage: Math.min(student.average + 5, 100)
        };
    });

    // Reduce: حساب مجموع المتوسطات بعد الرأفة
    const total = studentsAfterMercy.reduce(function(sum, student) {
        return sum + student.newAverage;
    }, 0);

    // حساب المتوسط العام مع معالجة عدم وجود طلاب
    const generalAverage = studentsAfterMercy.length > 0
        ? total / studentsAfterMercy.length
        : 0;

    // عرض التقرير
    if (studentsAfterMercy.length === 0) {
        mercyReport.innerHTML = `
            <div class="alert alert-warning">
                لا يوجد طلاب مستحقون للجنة الرأفة.
            </div>
        `;
    } else {
        mercyReport.innerHTML = `
            <h5>تقرير لجنة الرأفة</h5>

            <ul class="list-group mb-3">
                ${studentsAfterMercy.map(function(student) {
                    return `
                        <li class="list-group-item">
                            اسم الطالب: ${escapeHTML(student.name)}
                            <br>
                            المتوسط قبل الرأفة:
                            ${student.oldAverage.toFixed(2)}
                            <br>
                            المتوسط بعد الرأفة:
                            ${student.newAverage.toFixed(2)}
                        </li>
                    `;
                }).join("")}
            </ul>

            <p>
                عدد الطلاب المستحقين:
                ${studentsAfterMercy.length}
            </p>

            <p>
                مجموع المتوسطات بعد الرأفة:
                ${total.toFixed(2)}
            </p>

            <p>
                المتوسط العام بعد الرأفة:
                ${generalAverage.toFixed(2)}
            </p>
        `;
    }

});