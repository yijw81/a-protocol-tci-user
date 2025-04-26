import * as yup from 'yup'

export const loginValidationSchema = yup.object({
  ID: yup.string().required('아이디를 입력해주세요.'),
  password: yup.string().required('비밀번호를 입력해주세요.')
})

export const registrationValidationSchema = yup.object({
  name: yup.string().required('이름을 입력해주세요.'),
  //NOTE: Phone Validation is handled separately in the component AuthPhoneNumberInput
  loginUserId: yup.string()
    .matches(/^[a-zA-Z0-9]{4,20}$/, '4~20자의 영문, 숫자만 사용 가능합니다.')
    .required('아이디를 입력해주세요.'),
  password: yup
    .string()
    .required('비밀번호를 입력해주세요.')
    .matches(/^(?=.*[a-zA-Z])(?=.*\d)(?=.*[^\w\s])[A-Za-z\d\W]{8,}$/, '영문, 숫자, 특수문자를 모두 포함하여 8자리 이상으로 입력해야 합니다.'),
  verifyPassword: yup
    .string()
    .required('비밀번호를 입력해주세요.')
    .oneOf([yup.ref('password')], '비밀번호가 일치하지 않습니다.'),
  email: yup.string().required('이메일을 입력해주세요.').email('이메일 형식에 맞지 않습니다. 다시 입력해주세요.')
})

export const insuranceStep0FormValidationSchema = yup.object({
  insuranceId: yup.string().required('보험사를 선택해주세요.'),
  claimReason: yup.string().required('사유를 선택해주세요.'),
  occurrenceDate: yup.string().required('발병일(사고일)을 선택해주세요.'),
  occurrenceReason: yup
    .string()
    .required('발병 사유를 입력해주세요.')
})


export const insuranceFormValidationSchema = yup.object({
  idNumber1: yup
    .string()
    .required(' ')
    .matches(/^[0-9]+$/, ' ')
    .length(6, ''),
  idNumber2: yup
    .string()
    .required(' ')
    .matches(/^[0-9]+$/, ' ')
    .length(7, ' '),
  contact: yup
    .string()
    .required('전화번호를 입력해주세요')
    .matches(/^[0-9]+$/, ' ')
    .min(10, ' '),
  bankName: yup.string().required('은행을 선택해주세요'),
  accountNumber: yup
    .string()
    .required('계좌번호를 입력해주세요.')
    .matches(/^[0-9]+$/, '숫자만 입력 가능합니다'),
  depositorName: yup.string().required("예금주를 입력해주세요.")
})

export const resetPasswordSchema = yup.object({
  password: yup
    .string()
    .min(8, '비밀번호는 최소 8자 이상이어야 합니다.')
    .required('비밀번호를 입력해주세요.'),
  verifyPassword: yup
    .string()
    .oneOf([yup.ref('password')], '비밀번호가 일치하지 않습니다.')
    .required('비밀번호를 다시 입력해주세요.'),
})
