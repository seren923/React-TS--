import type { ReactNode } from 'react'
export interface User {
  id: number
  name: string
  age?: number
}

interface linkType{
  key:string,
  label:string,
}
export interface subType{
  icon:ReactNode,
  firstMenu:string,
  secondMenu?:string[],
  link:linkType
}