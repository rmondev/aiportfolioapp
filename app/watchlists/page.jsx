import React from 'react'
import Watchlist from '@/public/components/watchlist.jsx';

const Watchlists = () => {
  return (
       <main>
        <div>
            <header className='flex flex-col items-center text-4xl'>
                WatchLists
                <Watchlist/>
            </header>
        </div>
    </main>
  )
}

export default Watchlists
