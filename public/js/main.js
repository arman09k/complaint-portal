const form = document.getElementById('complaintForm');
const msg = document.getElementById('message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const subject = form.subject.value.trim();
  const description = form.description.value.trim();
  const images = form.images.files;

  if (!subject || !description) {
    msg.textContent = "Subject and Description are required.";
    msg.style.color = "red";
    return;
  }

  const formData = new FormData();
  formData.append('subject', subject);
  formData.append('description', description);
  for (let i = 0; i < images.length; i++) {
    formData.append('images', images[i]);
  }

  try {
    const res = await fetch('http://localhost:5000/api/complaint', {
      method: 'POST',
      body: formData
    });

    const data = await res.json();

    if (res.ok) {
      const trackingId = data.trackingId || data.trackingId; // handle both structures
      msg.innerHTML = `
        ✅ Complaint submitted successfully!<br>
        <b>Your tracking ID:</b> ${trackingId ? trackingId : 'Not available'} (save this for later to track your complaint)
      `;
      msg.style.color = "green";
      form.reset();
    } else {
      msg.textContent = data.error || "❌ Failed to submit complaint.";
      msg.style.color = "red";
    }
  } catch (err) {
    msg.textContent = "⚠️ Server error, please try again later.";
    msg.style.color = "red";
    // console.log(err);
  }
});
