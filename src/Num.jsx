import React from 'react'
import counterStore from './store'

export default function Num() {
        const count = counterStore(store => store.count)

  return (
    <div>
        <h1>{count}</h1>
    </div>
  )
}
