const wrapperBox = document.getElementById('wrapper-box');
const inputFieldGroup = document.getElementById('input-field-group');
const allinputs = document.querySelector('input');
const userNickname = document.getElementById('nickname');
const userEmail = document.getElementById('email');
const userPassword = document.getElementById('userPassword');
const confirmPassword = document.getElementById('confirmPassword');
const userPhone = document.getElementById('phone');
const registrationForm = document.getElementById('registrationForm');

const updateHelperText = (input, message, isValid) => {
    const inputGroup = input.parentElement;
    // <div class="inputGroup">
    //  <label for="username">사용자 이름</label>
    //  <input type="text" , id="nickname" , class="nicknameInput" />
    //  <span class="helperText">알림</span>
    // </div>

    console.log(userEmail.parentElement);
    // 한 개의 input태그의 부모 태그에 접근하는 것

    const helperText = inputGroup.getElementsByClassName('helperText')[0];

    if (isValid) {
        //isvaild는 boolean 타입
        inputGroup.classList.remove('invalid');
        inputGroup.classList.add('valid');
        helperText.style.visibility = 'hidden';
    }

    if (!isValid) {
        inputGroup.classList.remove('valid');
        inputGroup.classList.add('invalid');
        helperText.style.visibility = 'visible';
        helperText.innerText = message;
    }
};

// 알림이 사용되는 조건 명시
// 입력 필드가 비어있는지 확인

const checkEmptyinput = (input) => {
    if (input.value.trim() === '') {
        updateHelperText(input, '필수 정보입니다.', false);
        return false;
    } else {
        updateHelperText(input, '', true);
        return true;
    }
};

// 이메일 형식 확인
const validateEmailFormat = (input) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(input.value.trim())) {
        updateHelperText(input, '유효한 이메일 주소를 입력하세요.', false);
        return false;
    } else {
        updateHelperText(input, '', true);
        return true;
    }
};

const checkPasswordStrength = (passwordInput) => {
    const passwordValue = passwordInput.value.trim();
    const stringPattern = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

    if (stringPattern.test(passwordValue) == true) {
        updateHelperText(passwordInput, '굿', true);
        return true;
    } else {
        updateHelperText(passwordInput, '유효하지 않은 비밀번호 형식입니다.', false);
        return false;
    }
};

// 비밀번호 일치 확인
const validatePasswordMatch = (passwordInput, confirmPasswordInput) => {
    if (!passwordInput || !confirmPasswordInput) return false; // 안전장치

    const passwordValue = passwordInput.value.trim();
    const confirmValue = confirmPasswordInput.value.trim();

    if (passwordValue !== confirmValue) {
        updateHelperText(confirmPasswordInput, '비밀번호 불일치.', false);
        return false;
    } else {
        updateHelperText(confirmPasswordInput, '', true);
        return true;
    }
};

const validatePhoneNumber = (input) => {
    const phonePattern = /^0\d{1,2}-\d{3,4}-\d{4}$/;
    if (phonePattern.test(input.value.trim()) == true) {
        updateHelperText(input, '', true);
        return true;
    } else {
        updateHelperText(input, '전화번호 형식은 000-0000-0000 입니다.', false);
        return false;
    }
};

// 폼 제출시 입력 필드가 유효한 지 확인하는 함수
// 숙제 검사해서 모든 항목을 검토하는 것과 같음.

const validateForm = () => {
    const isNicknameValid = checkEmptyinput(userNickname);
    const isEmailValid = validateEmailFormat(userEmail);
    const isPasswordStrong = checkPasswordStrength(userPassword);
    const isPasswordMatch = validatePasswordMatch(userPassword, confirmPassword);
    const isPhoneValid = validatePhoneNumber(userPhone);

    return isNicknameValid && isEmailValid && isPasswordMatch && isPasswordStrong && isPhoneValid;
};

registrationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // 이걸 써줘야 유효성 검사가 가능하다.
    if (validateForm() == true) {
        console.log('모든 필드가 유효함.');
    } else {
        console.log('유효하지 않은 필드 존재');
    }
    console.log(e);
});

document.querySelectorAll('input').forEach((input) => {
    input.addEventListener('input', () => {
        switch (input.id) {
            case 'nickname':
                checkEmptyinput(input);
                break;
            case 'email':
                validateEmailFormat(input);
                break;
            case 'userPassword':
                checkPasswordStrength(input);
                break;
            case 'confirmPassword':
                validatePasswordMatch(userPassword, confirmPassword);
                break;
            case 'phone':
                validatePhoneNumber(input);
                break;
        }
    });
});
