function Person(name) {
    this.name = name;
    this.courses = [];
}

Person.prototype.getInfo = function () {
    console.log("Ім'я:", this.name);
};

Person.prototype.viewCourses = function () {
    const titles = this.courses.map(course => course.title);
    console.log(`${this.name} — курси: ${titles.length ? titles.join(", ") : "немає"}`);
};

function Course(title) {
    this.title = title;
    this.students = [];
}

Course.prototype.addStudent = function (student) {
    if (!this.students.includes(student)) {
        this.students.push(student);
        if (!student.courses.includes(this)) {
            student.courses.push(this);
        }
    }
};

Course.prototype.showStudents = function () {
    const names = this.students.map(student => student.name);
    console.log(`Курс "${this.title}" — студенти: ${names.length ? names.join(", ") : "немає"}`);
};

function Teacher(name) {
    Person.call(this, name);
}

Teacher.prototype = Object.create(Person.prototype);
Teacher.prototype.constructor = Teacher;

Teacher.prototype.addCourse = function (course) {
    if (!this.courses.includes(course)) {
        this.courses.push(course);
    }
};

function Student(name) {
    Person.call(this, name);
}

Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

const jsCourse = new Course("Програмування в Internet");
const netCourse = new Course("Мережеві технології");

const teacher = new Teacher("Ігор Тупичак");
teacher.addCourse(jsCourse);
teacher.addCourse(netCourse);

const student1 = new Student("Назарій Шило");
const student2 = new Student("Микола Кучминда");
const student3 = new Student("Дмитро Савчук");
const student4 = new Student("Ігор Мацишин");
const student5 = new Student("Максим Глоба");

jsCourse.addStudent(student1);
jsCourse.addStudent(student2);
jsCourse.addStudent(student3);
jsCourse.addStudent(student4);
jsCourse.addStudent(student5);

netCourse.addStudent(student1);
netCourse.addStudent(student3);
netCourse.addStudent(student5);

teacher.getInfo();
teacher.viewCourses();

const students = [student1, student2, student3, student4, student5];
students.forEach(student => {
    student.getInfo();
    student.viewCourses();
});

jsCourse.showStudents();
netCourse.showStudents();