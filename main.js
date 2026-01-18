// Form submission and card generation
document.getElementById("studentForm").addEventListener("submit", (e) => {
  e.preventDefault()
  console.log("[v0] Form submitted")

  const studentName = document.getElementById("studentName").value
  const dateOfBirth = document.getElementById("dateOfBirth").value
  const matricNumber = document.getElementById("matricNumber").value
  const faculty = document.getElementById("faculty").value
  const department = document.getElementById("department").value
  const bloodGroup = document.getElementById("bloodGroup").value
  const expirationYear = document.getElementById("expirationYear").value
  const studentPhoto = document.getElementById("studentPhoto").files[0]
  const signature = document.getElementById("signature").files[0]

  if (!studentPhoto || !signature) {
    alert("Please upload both photo and signature")
    return
  }

  document.getElementById("previewName").textContent = studentName
  document.getElementById("previewMatric").textContent = matricNumber
  document.getElementById("previewFaculty").textContent = faculty
  document.getElementById("previewDepartment").textContent = department
  document.getElementById("previewDOB").textContent = formatDate(dateOfBirth)
  document.getElementById("previewBlood").textContent = bloodGroup
  document.getElementById("previewExpiry").textContent = expirationYear

  // Handle photo preview
  if (studentPhoto) {
    const photoReader = new FileReader()
    photoReader.onload = (e) => {
      const photoDiv = document.getElementById("studentPhotoPreview")
      photoDiv.innerHTML = '<img src="' + e.target.result + '" alt="Student Photo">'
    }
    photoReader.readAsDataURL(studentPhoto)
  }

  // Handle signature preview
  if (signature) {
    const signatureReader = new FileReader()
    signatureReader.onload = (e) => {
      const signatureDiv = document.getElementById("signaturePreview")
      signatureDiv.innerHTML = '<img src="' + e.target.result + '" alt="Student Signature">'
    }
    signatureReader.readAsDataURL(signature)
  }

  // Generate QR code with student information
  const qrData = "UNIPORT|" + studentName + "|" + matricNumber + "|" + faculty + "|" + department
  generateQRCode(qrData)

  // Scroll to preview
  document.querySelector(".preview-section").scrollIntoView({ behavior: "smooth" })
})

// Format date function
function formatDate(dateString) {
  const options = { year: "numeric", month: "short", day: "numeric" }
  return new Date(dateString).toLocaleDateString("en-US", options)
}

// Declare QRCode variable
const QRCode = window.QRCode

function generateQRCode(data) {
  const qrContainer = document.getElementById("qrCode")
  qrContainer.innerHTML = ""

  QRCode.toCanvas(
    qrContainer,
    data,
    {
      width: 100,
      margin: 1,
      color: {
        dark: "#001b4d",
        light: "#ffffff",
      },
    },
    (error) => {
      if (error) {
        console.error("[v0] Error generating QR code:", error)
      } else {
        console.log("[v0] QR code generated successfully")
      }
    },
  )
}

// Card side switching - Front
document.getElementById("showFront").addEventListener("click", (e) => {
  e.preventDefault()
  document.getElementById("frontCard").style.display = "block"
  document.getElementById("backCard").style.display = "none"
  document.getElementById("showFront").classList.add("active")
  document.getElementById("showBack").classList.remove("active")
  console.log("[v0] Showing front card")
})

// Card side switching - Back
document.getElementById("showBack").addEventListener("click", (e) => {
  e.preventDefault()
  document.getElementById("frontCard").style.display = "none"
  document.getElementById("backCard").style.display = "block"
  document.getElementById("showFront").classList.remove("active")
  document.getElementById("showBack").classList.add("active")
  console.log("[v0] Showing back card")
})

// Declare html2canvas variable
const html2canvas = window.html2canvas

document.getElementById("printCard").addEventListener("click", () => {
  console.log("[v0] Print button clicked")

  const frontCard = document.getElementById("frontCard")
  const backCard = document.getElementById("backCard")

  // Show both cards temporarily for printing
  frontCard.style.display = "block"
  backCard.style.display = "block"

  // Trigger print dialog
  window.print()

  // Reset display after print dialog closes
  setTimeout(() => {
    const showFront = document.getElementById("showFront")
    if (showFront.classList.contains("active")) {
      backCard.style.display = "none"
    } else {
      frontCard.style.display = "none"
    }
  }, 500)
})

document.getElementById("saveCard").addEventListener("click", () => {
  console.log("[v0] Save as image button clicked")

  const matricNumber = document.getElementById("previewMatric").textContent
  const timestamp = new Date().getTime()

  // Get the currently displayed card
  const displayedCard =
    document.getElementById("frontCard").style.display !== "none"
      ? document.getElementById("frontCard")
      : document.getElementById("backCard")

  html2canvas(displayedCard, {
    backgroundColor: "#ffffff",
    scale: 2,
    logging: false,
    useCORS: true,
    allowTaint: true,
  })
    .then((canvas) => {
      // Create download link
      const link = document.createElement("a")
      link.href = canvas.toDataURL("image/png")
      link.download = "UNIPORT_ID_" + matricNumber + "_" + timestamp + ".png"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      console.log("[v0] ID Card saved successfully")
      alert("ID Card saved successfully!")
    })
    .catch((error) => {
      console.error("[v0] Error saving card:", error)
      alert("Error saving card. Please try again.")
    })
})

// Form validation enhancement
document.getElementById("matricNumber").addEventListener("input", (e) => {
  e.target.value = e.target.value.toUpperCase()
})
