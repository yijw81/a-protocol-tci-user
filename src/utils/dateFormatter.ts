import dayjs from 'dayjs'

export const dateFormatter = (date: Date) => {
  return dayjs(date).format('YYYY.MM.DD')
}

export const dateFormatter2 = (date: Date) => {
  return dayjs(date).format('YYMMDD')
}
export const dateFormatter3 = (date: Date) => {
  return dayjs(date).format('YYYY-MM-DD')
}
