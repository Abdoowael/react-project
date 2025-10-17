import Swal from 'sweetalert2'

export const showSuccess = (title, text) => {
  return Swal.fire({
    icon: 'success',
    title: title || 'Success',
    text,
    confirmButtonColor: '#f97316',
    zIndex: 100000
  })
}

export const showError = (title, text) => {
  return Swal.fire({
    icon: 'error',
    title: title || 'Error',
    text,
    confirmButtonColor: '#f97316',
    zIndex: 100000
  })
}

export const showWarning = (title, text) => {
  return Swal.fire({
    icon: 'warning',
    title: title || 'Warning',
    text,
    confirmButtonColor: '#f97316',
    zIndex: 100000
  })
}

export const showInfo = (title, text) => {
  return Swal.fire({
    icon: 'info',
    title: title || 'Info',
    text,
    confirmButtonColor: '#f97316',
    zIndex: 100000
  })
}

export const showConfirm = async ({
  title = 'Are you sure?',
  text,
  confirmButtonText = 'Yes',
  cancelButtonText = 'Cancel',
  icon = 'question'
} = {}) => {
  const result = await Swal.fire({
    title,
    text,
    icon,
    showCancelButton: true,
    confirmButtonText,
    cancelButtonText,
    confirmButtonColor: '#16a34a',
    cancelButtonColor: '#ef4444',
    zIndex: 100000
  })
  return result.isConfirmed
}

export const showAddedToCart = (productTitle, quantity = 1) => {
  const text = quantity > 1 ? `${quantity} items added to your cart.` : 'Item added to your cart.'
  return showSuccess(productTitle || 'Added to Cart', text)
}

export default {
  showSuccess,
  showError,
  showWarning,
  showInfo,
  showConfirm,
  showAddedToCart
}


