import React from 'react'
import '../../../assets/css/card-story.css'
const Cardstory = () => {
    return (
        <div>
            <div className="card card_story position-relative ">
                <div className="card-body p-0 d-flex justify-content-center">
                    <div className="content bg-secondary overflow-hidden rounded-2" >
                    </div>
                    <div className="user bg-transparent position-absolute bottom-0">
                        <div className="avatar">
                            <i className="bg-transparent  d-flex justify-content-center align-items-center ">
                                <svg className='border border-black rounded-5 p-1' xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
                                    <g
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="1.5">
                                        <path d="M17 8.5a5 5 0 1 0-10 0a5 5 0 0 0 10 0" />
                                        <path d="M19 20.5a7 7 0 1 0-14 0" />
                                    </g>
                                </svg>
                            </i>
                        </div>
                        <div className="name ">Trần Quang Huy</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cardstory
