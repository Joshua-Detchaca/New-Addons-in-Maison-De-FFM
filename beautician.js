// beautician.js - Handles loading and editing beautician profile

document.addEventListener('DOMContentLoaded', async () => {
  // Simulate fetching beautician profile (replace with real API call)
  const beauticianProfile = JSON.parse(localStorage.getItem('beauticianProfile')) || {
    name: 'Anna Marie',
    email: 'anna.marie@ffm.com',
    contact: '09123456789',
    skills: ['Facial', 'Hair Styling', 'Nail Art'],
    schedule: 'Mon-Fri: 9am-6pm',
    picture: 'assets/logo/default-beautician.png',
  };

  document.getElementById('profile-picture').src = beauticianProfile.picture;
  document.getElementById('beautician-name').textContent = beauticianProfile.name;
  document.getElementById('beautician-email').textContent = beauticianProfile.email;
  document.getElementById('beautician-contact').textContent = 'Contact: ' + beauticianProfile.contact;

  // Skills
  const skillsList = document.getElementById('beautician-skills');
  skillsList.innerHTML = '';
  beauticianProfile.skills.forEach(skill => {
    const li = document.createElement('li');
    li.textContent = skill;
    skillsList.appendChild(li);
  });

  // Schedule
  document.getElementById('beautician-schedule').textContent = beauticianProfile.schedule;

  // Edit button (future: open modal or form)
  document.getElementById('edit-profile-btn').addEventListener('click', () => {
    alert('Edit profile feature coming soon!');
  });
});
