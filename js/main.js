document.addEventListener("DOMContentLoaded", function () {
    const swiper = new Swiper('.swiper-container', {
      slidesPerView: 4,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 2000,  
        disableOnInteraction: false,  // Keeps autoplay running even if the user interacts
      },
      breakpoints: {
        1024: {
          slidesPerView: 4,
          spaceBetween: 30,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 20,
        },
        520: {
          slidesPerView: 2,
          spaceBetween: 10,
        },
        1: {
          slidesPerView: 1,
          spaceBetween: 10,
        },
      },
    });
  });


  document.addEventListener("DOMContentLoaded", function () {
    const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
    const sidebar = document.getElementById('sidebar_menu');
    const content = document.getElementById('content');
    const overlay = document.getElementById('overlay');
    const closeBtn = document.querySelector('.toggle-sidebar');

    // Function to toggle sidebar and overlay
    function toggleSidebar() {
        if (sidebar && content && overlay) {
            sidebar.classList.toggle('active');
            content.classList.toggle('blur');
            overlay.classList.toggle('active');
        }
    }

    // Function to close sidebar and overlay
    function closeSidebar() {
        if (sidebar && content && overlay) {
            sidebar.classList.remove('active');
            content.classList.remove('blur');
            overlay.classList.remove('active');
        }
    }

    // Sidebar toggle event listener
    if (sidebarToggleBtn) {
        sidebarToggleBtn.addEventListener('click', toggleSidebar);
    }

    // Close sidebar on close button click
    if (closeBtn) {
        closeBtn.addEventListener('click', closeSidebar);
    }

    // Close sidebar when clicking on the overlay
    if (overlay) {
        overlay.addEventListener('click', closeSidebar);
    }
});
