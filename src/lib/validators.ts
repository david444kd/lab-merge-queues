export const queuePattern = /^[0-9]+(,[0-9]+)*$/

export const validateQueue = (value: string, otherLength?: number) => {
  if (!value.trim()) {
    return 'Поле не должно быть пустым'
  }

  if (!queuePattern.test(value)) {
    return 'Можно вводить только числа через запятую, без пробелов'
  }

  const arr = value.split(',').map(Number)

  if (otherLength !== undefined && arr.length !== otherLength) {
    return 'Очереди должны быть одинаковой длины'
  }

  return true
}
