import arrow from '../assets/icons/arrow-pointing-right.svg?raw'
import check from '../assets/icons/check.svg?raw'
import checkCircle from '../assets/icons/check-circle.svg?raw'
import clock from '../assets/icons/clock-circle.svg?raw'
import closeCircle from '../assets/icons/close-circle.svg?raw'
import file from '../assets/icons/file.svg?raw'
import laptop from '../assets/icons/laptop.svg?raw'
import fileExclamation from '../assets/icons/file-exclamation.svg?raw'
import mail from '../assets/icons/mail.svg?raw'
import menu from '../assets/icons/menu.svg?raw'
import safety from '../assets/icons/safety.svg?raw'
import star from '../assets/icons/star.svg?raw'
import cart from '../assets/icons/shopping-cart.svg?raw'
import team from '../assets/icons/team.svg?raw'
import user from '../assets/icons/user.svg?raw'
import warning from '../assets/icons/warning.svg?raw'

export const icons = {
  arrow,
  check,
  checkCircle,
  clock,
  closeCircle,
  file,
  laptop,
  fileExclamation,
  mail,
  menu,
  safety,
  star,
  cart,
  team,
  user,
  warning,
} as const

export type IconName = keyof typeof icons
