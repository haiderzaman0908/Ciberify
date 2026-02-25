const SingleTestemonial = (props) => {
  return (
    <div className='w-full bg-white px-4 md:px-6 py-8 md:py-10 rounded-[0.6rem] shadow-sm font-[font1]'>
      
      {/* Author Info */}
      <div className='flex items-center gap-3 pb-3'>
        <div className='w-12 md:w-14'>
          <img className='w-full rounded-full object-cover' src="/Images/testimoniallogo-kIwT1oLg.png" alt="" />
        </div>
        <div>
          <h4 className='text-[0.85rem] md:text-[0.9rem]'>{props.authorName}</h4>
          <p className='text-[#888F9B] text-[0.7rem] md:text-[0.8rem]'>{props.role}</p>
        </div>
      </div>

      {/* Quote Icon */}
      <img src="/Images/Testemonialcoma.svg" alt="" className='w-5 md:w-6' />

      {/* Review Text */}
      <p className='text-[#364153] text-[0.95rem] md:text-[1.03rem] pt-2.5 pb-3'>{props.review}</p>

      {/* Rating + Company */}
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0'>
        {/* Rating */}
        <div className='flex gap-2 items-center'>
          <div className='flex gap-0.5'>
            {[...Array(5)].map((_, i) => (
              <svg key={i} xmlns="http://www.w3.org/2000/svg" fill="#D09411" viewBox="0 0 24 24" stroke="none" className="w-4 h-4">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
              </svg>
            ))}
          </div>
          <h1 className='font-bold text-[0.8rem] md:text-[0.9rem]'>5.0</h1>
        </div>

        {/* Company */}
        <div className='flex items-center gap-2.5 bg-[#D9D9D9] rounded-[0.9rem] px-2 py-0.5'>
          <img src="/Images/companysvg-CTEmtNUA.svg" alt="" className='w-4 md:w-5' />
          <p className='text-[0.55rem] md:text-[0.6rem]'>{props.company}</p>
        </div>
      </div>
    </div>
  )
}

export default SingleTestemonial;
