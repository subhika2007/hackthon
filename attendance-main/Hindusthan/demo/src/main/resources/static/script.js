let modelsLoaded = false;

document.addEventListener("DOMContentLoaded", async () => {
    setCurrentDate();
    startCamera();
    startIdCardCamera();
    await loadModels();
});

// LOAD FACE-API MODELS
async function loadModels() {
    try {
        await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
        await faceapi.nets.faceLandmark68Net.loadFromUri('/models');
        await faceapi.nets.faceRecognitionNet.loadFromUri('/models');
        modelsLoaded = true;
        console.log("Face API models loaded");
    } catch (error) {
        console.error("Error loading models:", error);
        alert("Error loading face detection models. Ensure models are hosted at /models.");
    }
}

// AUTO DATE
function setCurrentDate() {
    const today = new Date();
    const dateString = today.toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
    document.getElementById("currentDate").value = dateString;
    document.getElementById("studentDate").value = dateString; // For add student page
}

// CAMERA FOR PHOTO (Front Camera)
const video = document.getElementById("video");
const photoCanvas = document.getElementById("photoCanvas");
const photoCtx = photoCanvas.getContext("2d");

function startCamera() {
    const constraints = { video: { facingMode: "user" } };

    navigator.mediaDevices.getUserMedia(constraints)
        .then(stream => {
            video.srcObject = stream;
            video.addEventListener("canplay", () => video.play());
        })
        .catch(err => {
            console.error("Error accessing front camera for photo:", err);
            alert("Error accessing front camera: " + err.message + ". Trying default camera...");

            navigator.mediaDevices.getUserMedia({ video: true })
                .then(stream => {
                    video.srcObject = stream;
                    video.addEventListener("canplay", () => video.play());
                })
                .catch(() => alert("Camera access failed. Check permissions."));
        });
}

async function capturePhoto() {
    if (video.readyState >= 2 && video.videoWidth > 0) {
        photoCtx.drawImage(video, 0, 0, photoCanvas.width, photoCanvas.height);

        if (modelsLoaded) {
            const detections = await faceapi.detectAllFaces(
                video,
                new faceapi.TinyFaceDetectorOptions()
            );

            if (detections.length === 0) {
                alert("No face detected. Please ensure your full face is visible.");
                return;
            } else if (detections.length > 1) {
                alert("Multiple faces detected. Only one person allowed.");
                return;
            }
        }
    } else {
        alert("Camera not ready. Please wait.");
    }
}

// ID CARD CAMERA (Back Camera)
const idCardVideo = document.getElementById("idCardVideo");
const idCardCanvas = document.getElementById("idCardCanvas");
const idCardCtx = idCardCanvas.getContext("2d");

function startIdCardCamera() {
    const constraints = { video: { facingMode: "environment" } };

    navigator.mediaDevices.getUserMedia(constraints)
        .then(stream => {
            idCardVideo.srcObject = stream;
            idCardVideo.addEventListener("canplay", () => idCardVideo.play());
        })
        .catch(err => {
            console.error("Error accessing back camera:", err);
            alert("Error accessing back camera. Trying default camera...");

            navigator.mediaDevices.getUserMedia({ video: true })
                .then(stream => {
                    idCardVideo.srcObject = stream;
                    idCardVideo.addEventListener("canplay", () => idCardVideo.play());
                })
                .catch(() => alert("Camera access failed."));
        });
}

async function captureIdCard() {
    if (idCardVideo.readyState >= 2 && idCardVideo.videoWidth > 0) {
        idCardCtx.drawImage(idCardVideo, 0, 0, idCardCanvas.width, idCardCanvas.height);

        if (modelsLoaded) {
            const detections = await faceapi.detectAllFaces(
                idCardVideo,
                new faceapi.TinyFaceDetectorOptions()
            );

            if (detections.length > 0) {
                alert("Face detected in ID card scan. Scan the barcode, not a human face.");
                return;
            }
        }
    } else {
        alert("ID card camera not ready. Please wait.");
    }
}

// STUDENT PHOTO CAMERA (Front Camera for Add Student)
const studentPhotoVideo = document.getElementById("studentPhotoVideo");
const studentPhotoCanvas = document.getElementById("studentPhotoCanvas");
const studentPhotoCtx = studentPhotoCanvas.getContext("2d");

function startStudentPhotoCamera() {
    const constraints = { video: { facingMode: "user" } };

    navigator.mediaDevices.getUserMedia(constraints)
        .then(stream => {
            studentPhotoVideo.srcObject = stream;
            studentPhotoVideo.addEventListener("canplay", () => studentPhotoVideo.play());
        })
        .catch(err => {
            console.error("Error accessing front camera for student photo:", err);
            alert("Error accessing front camera: " + err.message + ". Trying default camera...");

            navigator.mediaDevices.getUserMedia({ video: true })
                .then(stream => {
                    studentPhotoVideo.srcObject = stream;
                    studentPhotoVideo.addEventListener("canplay", () => studentPhotoVideo.play());
                })
                .catch(() => alert("Camera access failed. Check permissions."));
        });
}

async function captureStudentPhoto() {
    if (studentPhotoVideo.readyState >= 2 && studentPhotoVideo.videoWidth > 0) {
        studentPhotoCtx.drawImage(studentPhotoVideo, 0, 0, studentPhotoCanvas.width, studentPhotoCanvas.height);

        if (modelsLoaded) {
            const detections = await faceapi.detectAllFaces(
                studentPhotoVideo,
                new faceapi.TinyFaceDetectorOptions()
            );

            if (detections.length === 0) {
                alert("No face detected. Please ensure your full face is visible.");
                return;
            } else if (detections.length > 1) {
                alert("Multiple faces detected. Only one person allowed.");
                return;
            }
        }
    } else {
        alert("Camera not ready. Please wait.");
    }
}

// STUDENT ID CARD CAMERA (Back Camera for Add Student)
const studentIdCardVideo = document.getElementById("studentIdCardVideo");
const studentIdCardCanvas = document.getElementById("studentIdCardCanvas");
const studentIdCardCtx = studentIdCardCanvas.getContext("2d");

function startStudentIdCardCamera() {
    const constraints = { video: { facingMode: "environment" } };

    navigator.mediaDevices.getUserMedia(constraints)
        .then(stream => {
            studentIdCardVideo.srcObject = stream;
            studentIdCardVideo.addEventListener("canplay", () => studentIdCardVideo.play());
        })
        .catch(err => {
            console.error("Error accessing back camera for student ID:", err);
            alert("Error accessing back camera. Trying default camera...");

            navigator.mediaDevices.getUserMedia({ video: true })
                .then(stream => {
                    studentIdCardVideo.srcObject = stream;
                    studentIdCardVideo.addEventListener("canplay", () => studentIdCardVideo.play());
                })
                .catch(() => alert("Camera access failed."));
        });
}

async function captureStudentIdCard() {
    if (studentIdCardVideo.readyState >= 2 && studentIdCardVideo.videoWidth > 0) {
        studentIdCardCtx.drawImage(studentIdCardVideo, 0, 0, studentIdCardCanvas.width, studentIdCardCanvas.height);

        if (modelsLoaded) {
            const detections = await faceapi.detectAllFaces(
                studentIdCardVideo,
                new faceapi.TinyFaceDetectorOptions()
            );

            if (detections.length > 0) {
                alert("Face detected in ID card scan. Scan the barcode, not a human face.");
                return;
            }
        }
    } else {
        alert("ID card camera not ready. Please wait.");
    }
}

// SUBMIT ATTENDANCE
function addAttendance() {
    const roll = document.getElementById("rollNumber").value.trim();
    const name = document.getElementById("studentName").value.trim();
    const status = document.getElementById("status").value;

    const namePattern = /^[A-Za-z\s\-]+$/;

    if (!roll || !name) {
        alert("Please fill all details.");
        return;
    }

    if (!namePattern.test(name)) {
        alert("Name can contain only letters, spaces, and hyphens.");
        return;
    }

    if (status === "Absent") {
        alert("Select 'Present' to submit attendance.");
        return;
    }

    // Get students from localStorage
    const students = JSON.parse(localStorage.getItem("students")) || [];
    const student = students.find(s => s.rollNumber == roll);

    if (!student) {
        alert("Student not found. Please add the student first.");
        return;
    }

    // Add attendance to localStorage
    const attendance = JSON.parse(localStorage.getItem("attendance")) || [];
    const today = new Date().toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    attendance.push({
        rollNumber: roll,
        studentName: name,
        status: status,
        date: today,
        faceImage: photoCanvas.toDataURL("image/png"),
        idCardImage: idCardCanvas.toDataURL("image/png")
    });

    localStorage.setItem("attendance", JSON.stringify(attendance));
    alert("Attendance saved successfully!");
    location.reload();
}

// VIEW ATTENDANCE
function viewAttendance() {
    const password = prompt("Enter password to view attendance:");
    if (password === "1234") {
        document.getElementById("mainPage").style.display = "none";
        document.getElementById("attendancePage").style.display = "block";
        loadAttendance();
    } else {
        alert("Incorrect password.");
    }
}

// ADD STUDENT PAGE
function addStudent() {
    const password = prompt("Enter password to add student:");
    if (password === "5678") {
        document.getElementById("mainPage").style.display = "none";
        document.getElementById("addStudentPage").style.display = "block";
        startStudentPhotoCamera();
        startStudentIdCardCamera();
    } else {
        alert("Incorrect password.");
    }
}

// SUBMIT STUDENT
function submitStudent() {
    const roll = document.getElementById("newRollNumber").value.trim();
    const name = document.getElementById("newStudentName").value.trim();

    const namePattern = /^[A-Za-z\s\-]+$/;

    if (!roll || !name) {
        alert("Please fill all details.");
        return;
    }

    if (!namePattern.test(name)) {
        alert("Name can contain only letters, spaces, and hyphens.");
        return;
    }

    // Get students from localStorage
    const students = JSON.parse(localStorage.getItem("students")) || [];
    const existingStudent = students.find(s => s.rollNumber == roll);

    if (existingStudent) {
        alert("Student with this roll number already exists.");
        return;
    }

    // Add student to localStorage
    students.push({
        rollNumber: roll,
        studentName: name,
        faceImage: studentPhotoCanvas.toDataURL("image/png"),
        idCardImage: studentIdCardCanvas.toDataURL("image/png")
    });

    localStorage.setItem("students", JSON.stringify(students));
    alert("Student registered successfully!");
    location.reload();
}

// LOAD ATTENDANCE
function loadAttendance() {
    const filterDate = document.getElementById("filterDate").value;
    const attendance = JSON.parse(localStorage.getItem("attendance")) || [];
    const container = document.getElementById("attendanceContainer");
    container.innerHTML = "";

    let filteredAttendance = attendance;
    if (filterDate) {
        filteredAttendance = attendance.filter(record => record.date === filterDate);
    }

    if (filteredAttendance.length === 0) {
        container.innerHTML = "<p class='no-records'>No records found.</p>";
        return;
    }

    const groupedByDate = filteredAttendance.reduce((acc, record) => {
        const date = record.date;
        if (!acc[date]) acc[date] = [];
        acc[date].push(record);
        return acc;
    }, {});

    for (const date in groupedByDate) {
        const dateSection = document.createElement("div");
        dateSection.className = "date-section";

        const dateHeader = document.createElement("h3");
        dateHeader.className = "date-header";
        dateHeader.textContent = date;
        dateSection.appendChild(dateHeader);

        groupedByDate[date].forEach(record => {
            const recordDiv = document.createElement("div");
            recordDiv.className = record.status === "Present" ? "present" : "absent";
            recordDiv.innerHTML = `<strong>${record.rollNumber}</strong> - ${record.studentName} (${record.status})`;
            dateSection.appendChild(recordDiv);
        });

        container.appendChild(dateSection);
    }
}

// BACK TO MAIN
function backToMain() {
    document.getElementById("mainPage").style.display = "block";
    document.getElementById("attendancePage").style.display = "none";
    document.getElementById("addStudentPage").style.display = "none";
}