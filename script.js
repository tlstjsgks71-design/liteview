document.addEventListener('DOMContentLoaded', function () {
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('main');
    const companyListView = document.getElementById('company-list-view');

    // 햄버거 메뉴: 사이드바 열기/닫기 + 본문 밀어내기
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', function () {
            sidebar.classList.toggle('active');
            mainContent.classList.toggle('shifted');
        });
    }

    // 사이드바 '회사 목록보기' (추후 목록 페이지 연결 예정)
    if (companyListView) {
        companyListView.addEventListener('click', function (e) {
            e.preventDefault();
            alert('회사 목록보기 클릭됨! 여기에 회사 목록이 표시될 예정입니다.');
        });
    }

    // 카테고리 필터 드롭다운 (한 번에 하나만 열림)
    const categoryToggles = document.querySelectorAll('.category-toggle');

    categoryToggles.forEach(toggle => {
        toggle.addEventListener('click', function (event) {
            event.stopPropagation(); // 바깥 클릭 핸들러로 버블링 방지

            const isActive = this.classList.contains('active');
            closeAllDropdowns();

            // 닫혀 있던 드롭다운을 클릭한 경우에만 연다
            if (!isActive) {
                const dropdownContent = this.nextElementSibling; // 바로 뒤의 .dropdown-content
                if (dropdownContent) {
                    dropdownContent.classList.add('show');
                    this.classList.add('active');
                }
            }
        });
    });

    // 드롭다운 바깥을 클릭하면 모두 닫기
    window.addEventListener('click', function (event) {
        if (!event.target.closest('.category-item-wrapper')) {
            closeAllDropdowns();
        }
    });

    function closeAllDropdowns() {
        document.querySelectorAll('.dropdown-content').forEach(d => d.classList.remove('show'));
        document.querySelectorAll('.category-toggle').forEach(t => t.classList.remove('active'));
    }
});
