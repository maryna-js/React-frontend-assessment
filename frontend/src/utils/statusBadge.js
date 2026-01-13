export const getStatusBadgeClass = (status) => {
  const baseClass = 'px-2 py-1 rounded-full text-xs font-semibold';
  switch (status) {
    case 'Active':
      return `${baseClass} bg-green-100 text-green-800`;
    case 'Discharged':
      return `${baseClass} bg-blue-100 text-blue-800`;
    case 'Pending':
      return `${baseClass} bg-yellow-100 text-yellow-800`;
    case 'Cancelled':
      return `${baseClass} bg-red-100 text-red-800`;
    default:
      return `${baseClass} bg-gray-100 text-gray-800`;
  }
};

