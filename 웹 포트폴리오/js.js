

document.addEventListener('DOMContentLoaded', function() {
    const majors = document.querySelectorAll('.majors .major');

    majors.forEach(major => {
        // 전체 major 요소를 클릭하면 숨겨진 내용을 보이게 함
        major.addEventListener('click', function() {
            const hiddenContent = major.querySelector('.hidden-content');
            hiddenContent.classList.toggle('show');
        });
    });
});

// script.js

function showSubjectInfo(subject) {
    // 과목 정보를 가져와서 표시하는 예시입니다.
    var subjectInfo = getSubjectInfo(subject); // 과목 정보를 가져오는 함수 (예: 데이터베이스 조회 등)

    // 과목 정보를 표시할 팝업 창을 생성합니다.
    var popup = window.open('', '_blank', 'width=400,height=300');

    // 팝업 창에 과목 정보를 HTML 형식으로 추가합니다.
    popup.document.write(`
       <html>
        <head>
            <title>과목 정보</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 20px;
                    background-color: #1E1E1E;
                    color: #D4D4D4;
                }
                h3 {
                    margin-top: 0;
                }
                .subject-details {
                    background-color: #282C34;
                    padding: 20px;
                    border-radius: 5px;
                    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                }
                .subject-details h3 {
                    color: #61AFEF;
                }
                .subject-details p {
                    color: #D4D4D4;
                }
            </style>
        </head>
        <body>
            <div class="subject-details">
                <h3>${subject}</h3>
                <p>${subjectInfo}</p>
            </div>
        </body>
        </html>
    `);

    // 팝업 창을 화면에 보여줍니다.
    popup.focus();
}

// 예시로 과목 정보를 반환하는 가상의 함수
function getSubjectInfo(subject) {
    // 각 과목에 대한 정보를 가상으로 반환하는 부분입니다.
    switch (subject) {
        case '자바':
            return `
                교수님 : 이종구 교수님<br>
                강의실 : 디지털정보관-325<br>
                분반 : 1분반
            `;
        case '웹':
            return `
                교수님 : 이종구 교수님<br>
                강의실 : 디지털정보관-325<br>
                분반 : 1분반
            `;
        case '머신러닝':
            return `
                교수님 : 이종찬 교수님<br>
                강의실 : 디지털정보관-326-1<br>
                분반 : 2분반
            `;
        case '영상처리':
            return `
                교수님 : 엄경배 교수님<br>
                강의실 : 디지털정보관-328<br>
                분반 : 1분반
            `;
        case '게임공학':
            return `
                교수님 : 신성윤 교수님<br>
                강의실 : 디지털정보관-325,327<br>
                분반 : 2분반
            `;
        case '시스템분석':
            return `
                교수님 : 최미란 교수님<br>
                강의실 : 디지털정보관-327<br>   
                분반 : 1분반
            `;
        default:
            return '과목 정보를 찾을 수 없습니다.';
    }
}   



document.addEventListener('DOMContentLoaded', function() {
    const bars = document.querySelectorAll('.bar');

    bars.forEach(bar => {
        const value = bar.querySelector('.bar__value');
        const skillTitle = bar.querySelector('.bar__metadata span:first-child').textContent.trim(); // 스킬 제목 가져오기
        const initialValue = parseInt(value.style.width, 10) || 0; // 초기 너비를 현재 스타일에서 가져오거나 0으로 설정
        const targetWidth = skillTitle === 'HTML, CSS' ? 60 : 50; // 목표 너비 설정 (HTML, CSS는 60%, 나머지는 50%)
        const percentText = bar.querySelector('.bar__metadata span:last-child');

        value.style.width = `${initialValue}%`; // 초기 너비 설정
        percentText.textContent = `${initialValue}%`; // 초기 텍스트 설정

        bar.addEventListener('mouseover', function() {
            let width = 0;
            const increment = 1; // 증가량

            const interval = setInterval(function() {
                if (width >= targetWidth) {
                    clearInterval(interval);
                } else {
                    width += increment;
                    value.style.width = `${width}%`;
                    percentText.textContent = `${width}%`; // 텍스트 업데이트
                }
            }, 50); // 20ms 간격으로 너비 증가

            value.style.transition = 'none'; // 트랜지션 초기화
        });

    });
});

document.addEventListener('DOMContentLoaded', function() {
    const categories = document.querySelectorAll('.category');
    const projects = document.querySelectorAll('.project');

    categories.forEach(category => {
        category.addEventListener('click', function() {
            const selectedCategory = category.getAttribute('data-category');
            
            projects.forEach(project => {
                const projectType = project.getAttribute('data-type');
                
                if (selectedCategory === 'all' || selectedCategory === projectType) {
                    project.style.display = 'block';
                } else {
                    project.style.display = 'none';
                }
            });
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // 장소 클릭 시 네이버 지도 링크로 이동
    document.getElementById('location').addEventListener('click', function() {
        window.open('https://map.naver.com/?query=군산시+황룡1길+16', '_blank');
    });

    // 이메일 클릭 시 메일 앱 열기
    document.getElementById('email').addEventListener('click', function() {
        window.location.href = 'mailto:rhalstjr7930@naver.com';
    });

    // 전화번호 클릭 시 전화 걸기
    document.getElementById('tel').addEventListener('click', function() {
        window.location.href = 'tel:01031027930';
    });
});


const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

// 초기 슬라이드 활성화
slides[currentSlide].classList.add('active');

slides.forEach((slide, index) => {
    slide.addEventListener('click', () => {
        // 현재 보이는 슬라이드의 .active 클래스 제거
        slides[currentSlide].classList.remove('active');

        // 다음 슬라이드 인덱스 계산
        currentSlide = (currentSlide + 1) % slides.length;

        // 다음 슬라이드에 .active 클래스 추가
        slides[currentSlide].classList.add('active');

        // 슬라이드 전환 시 이전 슬라이드의 이미지 숨기기
        setTimeout(() => {
            slides.forEach((slide, index) => {
                slide.style.display = 'none';
            });
            slides[currentSlide].style.display = 'flex';
        }, 500); // 0.5초 후에 실행 (트랜지션 시간과 맞춤)
    });
});







