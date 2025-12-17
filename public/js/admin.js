const token = localStorage.getItem('token');
const list = document.getElementById('complaintsList');
const logoutBtn = document.getElementById('logoutBtn');
let currentImages = [];
let currentIndex = 0;
const imageModal = document.createElement('div');
imageModal.classList.add('image-modal');
imageModal.innerHTML = `
  <div class="image-viewer">
    <span id="closeModal">&times;</span>
    <img id="modalImage" src="" />
  </div>
`;
document.body.appendChild(imageModal);
const modalImage = document.getElementById('modalImage');
const closeModal = document.getElementById('closeModal');

if (!token) {
  window.location.href = 'login.html';
}

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('token');
  window.location.href = 'login.html';
});

closeModal.addEventListener('click', () => {
  imageModal.style.display = 'none';
  currentImages = [];
  currentIndex = 0;
});

document.addEventListener('keydown', (e) => {
  if (imageModal.style.display === 'block' && currentImages.length > 0) {
    if (e.key === 'ArrowRight') {
      currentIndex = (currentIndex + 1) % currentImages.length;
      modalImage.src = currentImages[currentIndex];
    } else if (e.key === 'ArrowLeft') {
      currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
      modalImage.src = currentImages[currentIndex];
    } else if (e.key === 'Escape') {
      imageModal.style.display = 'none';
      currentImages = [];
      currentIndex = 0;
    }
  }
});

async function loadComplaints() {
  try {
    const res = await fetch('http://localhost:5000/admin/complaints', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (!res.ok) {
      list.innerHTML = `<p>${data.error || "Unauthorized"}</p>`;
      return;
    }
    list.innerHTML = data.map(c => `
      <div class="complaint">
        <h3>${c.subject}</h3>
        <p>${c.description}</p>
        ${c.images && c.images.length
          ? c.images.map(i => `<img class="thumb" src="http://localhost:5000/${i}" width="100">`).join('')
          : ''
        }
        <p><b>Status:</b> ${c.status || 'Pending'}</p>
        ${c.status !== 'Resolved' ? `
          <button class="resolve-btn" data-id="${c._id}">Mark as Resolved</button>
        ` : `<p style="color:green;"><b>✅ Resolved</b></p>`}
      </div>
    `).join('');
    document.querySelectorAll('.resolve-btn').forEach(btn => {
      btn.addEventListener('click', () => resolveComplaint(btn.dataset.id));
    });
    document.querySelectorAll('.thumb').forEach(img => {
      img.addEventListener('click', (e) => {
        const parent = e.target.closest('.complaint');
        currentImages = Array.from(parent.querySelectorAll('.thumb')).map(i => i.src);
        currentIndex = currentImages.indexOf(e.target.src);
        modalImage.src = currentImages[currentIndex];
        imageModal.style.display = 'block';
      });
    });
  } catch (err) {
    list.innerHTML = "<p>Error loading complaints.</p>";
    console.log(err);
  }
}

async function resolveComplaint(id) {
  if (!confirm("Mark this complaint as resolved?")) return;
  try {
    const res = await fetch(`http://localhost:5000/admin/complaint/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status: 'Resolved' })
    });
    const data = await res.json();
    if (res.ok) {
      alert("✅ Complaint marked as resolved!");
      loadComplaints();
    } else {
      alert(data.error || "Failed to update complaint.");
    }
  } catch (err) {
    alert("Server error while updating complaint.");
    console.log(err);
  }
}

loadComplaints();
