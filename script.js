 // Simulate loading
        setTimeout(() => {
            document.getElementById('loading').style.display = 'none';
        }, 1500);
        // Current user state
        let currentUser = null;
        // Show specific page
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Show navbar if not on login page
            if (pageId !== 'login') {
                document.getElementById('navbar').classList.remove('hidden');
            } else {
                document.getElementById('navbar').classList.add('hidden');
            }
        }
        // Handle login
        function handleLogin(event) {
            event.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            // Simple validation (demo purposes)
            if (email === 'admin@example.com' && password === 'admin123') {
                currentUser = {
                    name: 'Administrator',
                    email: email,
                    role: 'admin'
                };
                document.getElementById('userName').textContent = currentUser.name;
                showPage('dashboard');
                
                // Show success notification
                alert('Login berhasil! Selamat datang ' + currentUser.name);
            } else {
                alert('Login gagal. Silakan coba lagi dengan email: admin@example.com dan password: admin123');
            }
        }
        // Handle tracking form
        function handleTracking(event) {
            event.preventDefault();
            const resiNumber = document.getElementById('resiNumber').value;
            const courier = document.getElementById('courier').value;
            
            if (resiNumber && courier) {
                // Update result page with tracking info
                document.getElementById('resultResiNumber').textContent = resiNumber;
                
                // Simulate different statuses based on resi number
                const statusElement = document.getElementById('resultStatus');
                if (resiNumber.includes('001')) {
                    statusElement.textContent = 'Terkirim';
                    statusElement.className = 'px-4 py-2 bg-green-500 text-white text-sm font-medium rounded-full';
                } else if (resiNumber.includes('002')) {
                    statusElement.textContent = 'Dalam Perjalanan';
                    statusElement.className = 'px-4 py-2 bg-yellow-500 text-white text-sm font-medium rounded-full';
                } else {
                     statusElement.textContent = 'Menunggu';
                    statusElement.className = 'px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-full';
                }
                
                showPage('tracking-result');
            } else {
                alert('Silakan isi nomor resi dan pilih kurir');
            }
        }
        // Logout function
        function logout() {
            currentUser = null;
            showPage('login');
            alert('Anda telah logout dari sistem');
        }
        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            showPage('login');
        })