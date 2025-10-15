import React, { PropsWithChildren } from 'react'

const AuthedLayout = ({children}:PropsWithChildren) => {
  return (
    <>
        {children}
    </>
  )
}

export default AuthedLayout
