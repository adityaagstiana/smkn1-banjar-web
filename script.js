document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('aditya-menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            const menuMobile = document.getElementById('aditya-menu-mobile');
            if (menuMobile) {
                menuMobile.classList.toggle('hidden');
            }
        });
    }

    const guestbookForm = document.getElementById('aditya-guestbook-form');
    
    if (guestbookForm) {
        guestbookForm.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            const form = event.target;
            const messageDiv = document.getElementById('form-message');
            
            const name = form.querySelector('#guest-name').value;
            const email = form.querySelector('#guest-email').value;
            const message = form.querySelector('#guest-message').value;

            if (!name || !email || !message) {
                messageDiv.textContent = 'Harap isi semua kolom yang wajib diisi.';
                messageDiv.classList.remove('hidden', 'bg-green-200', 'text-green-800');
                messageDiv.classList.add('bg-red-200', 'text-red-800');
                return;
            }

            console.log('Form Submitted:', { name, email, message });
            
            messageDiv.textContent = 'Terima kasih, ' + name + '! Pesan Anda telah berhasil terkirim.';
            messageDiv.classList.remove('hidden', 'bg-red-200', 'text-red-800');
            messageDiv.classList.add('bg-green-200', 'text-green-800');

            form.reset();
            
            setTimeout(() => {
                if (messageDiv) {
                    messageDiv.classList.add('hidden');
                }
            }, 5000);
        });
    }

});