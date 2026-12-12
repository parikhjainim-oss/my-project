const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

export function formatINR(value: number) {
  return `₹${inr.format(value)}`
}

export function formatCount(value: number) {
  return inr.format(value)
}

export function deliveryDate(daysFromNow: number) {
  const d = new Date()
  d.setDate(d.getDate() + daysFromNow)
  return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
}

const PINCODE_CITIES: Record<string, string> = {
  '560001': 'Bengaluru',
  '380001': 'Ahmedabad',
  '400001': 'Mumbai',
  '110001': 'New Delhi',
  '600001': 'Chennai',
  '500001': 'Hyderabad',
  '700001': 'Kolkata',
  '411001': 'Pune',
  '302001': 'Jaipur',
  '226001': 'Lucknow',
  '160001': 'Chandigarh',
  '682001': 'Kochi',
}

export function cityForPincode(pincode: string): string {
  if (PINCODE_CITIES[pincode]) return PINCODE_CITIES[pincode]
  const prefix = pincode.slice(0, 2)
  switch (prefix) {
    case '11':
      return 'New Delhi'
    case '12':
    case '13':
      return 'Gurugram'
    case '20':
    case '22':
      return 'Noida'
    case '30':
      return 'Jaipur'
    case '38':
    case '39':
      return 'Ahmedabad'
    case '40':
      return 'Mumbai'
    case '41':
      return 'Pune'
    case '50':
      return 'Hyderabad'
    case '56':
      return 'Bengaluru'
    case '60':
      return 'Chennai'
    case '68':
      return 'Kochi'
    case '70':
      return 'Kolkata'
    default:
      return 'India'
  }
}

export const POPULAR_CITIES = [
  { city: 'Bengaluru', pincode: '560001' },
  { city: 'Mumbai', pincode: '400001' },
  { city: 'New Delhi', pincode: '110001' },
  { city: 'Ahmedabad', pincode: '380001' },
  { city: 'Hyderabad', pincode: '500001' },
  { city: 'Chennai', pincode: '600001' },
]

export const FREE_DELIVERY_THRESHOLD = 499
export const DELIVERY_FEE = 40
