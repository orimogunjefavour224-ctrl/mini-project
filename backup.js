const teachers = {
Piano: ["Mr. Johnson", "Ms. Lee" ,"Mr. Carter", "Ms. Kim", "Mr. Thompson"],
Guitar: ["Mr. Brown", "Ms. Davis" , "Mr. Evans", "Ms. Miller", "Mr. Garcia"],
Violin: ["Mr. Adams", "Ms. Clark" , "Ms. Rivera", "Mr. Brooks", "Ms. Foster"],
};

const costPerMinute=10;
document.getElementById("age").addEventListener("input", function () {
const age = parseInt(this.value);
const guardianSection = document.getElementById("guardianSection");
const minorText = document.getElementById("minorText");
if (age < 18) {
guardianSection.classList.remove("hidden");
minorText.classList.remove("hidden");
} else {
guardianSection.classList.add("hidden");
minorText.classList.add("hidden");
}
});
document.getElementById("loadTeachers").addEventListener("click", function () {
    const lessonType = document.getElementById("lessonType").value;
    const teacherSelect = document.getElementById("teacher");
    const teacherSection = document.getElementById("teacherSection");
    if(!lessonType){
        alert("Select lesson type first");
        return;
    }
    teacherSelect.innerHTML="";
    const list= teachers[lessonType];

    if(list.length==0){
        alert("No slots available for the lesson.");
        return;
    }
    teacherSection.classList.remove("hidden");

    list.forEach(t=>{
        const option= document.createElement("option");
        option.value=t;
        option.textContent = t;
        teacherSelect.appendChild(option);
    });
});
document.getElementById("bookingForm").addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const guardian = document.getElementById("guardian").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const lessonType = document.getElementById("lessonType").value;
    const duration = document.getElementById("duration").value;
    const teacher = document.getElementById("teacher").value;
    if(!name || !age || !phone || !email || !date || !time || !lessonType || !duration || !teacher || (age<18 && !guardian)){
        alert("Please Fill the required fields.");
        return;
    }
    const totalCost= duration*costPerMinute;
    const summary= document.getElementById("summary");
    summary.innerHTML=`
    <h2 class="text-xl font-bold mb-2">Booking Summary</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Age:</strong> ${age}</p>
    ${age < 18 ?`<p><strong>Guardian:</strong> ${guardian}</p>` : ""}
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Lesson:</strong> ${lessonType}</p>
    <p><strong>Date:</strong> ${date}</p>
    <p><strong>Time:</strong> ${time}</p>
    <p><strong>Teacher:</strong> ${teacher}</p>
    <p><strong>Duration:</strong> ${duration} minutes</p>
    <p><strong>Total Cost:</strong> $${totalCost}</p>
    `;
    summary.classList.remove("hidden");
});