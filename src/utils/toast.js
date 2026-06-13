import { showSuccessAlert, showErrorAlert, showInfoAlert } from './alerts'

export function toastSuccess(message) {
  return showSuccessAlert('Success', message, 3000)
}

export function toastError(message) {
  return showErrorAlert('Error', message)
}

export function toastInfo(message) {
  return showInfoAlert('Notice', message)
}
