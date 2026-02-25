import React from 'react'

const Loader = () => {
  return (
    <div  className='relative flex gap-2 justify-center items-center h-screen'>
        <div className="loader-box relative">
                <style>{`
                    .loader-box {
                        width: 80px;
                        height: 80px;
                        background-color: #FFD9BF;
                        border-radius: 9999px;
                        animation: morphShape 1.5s ease-in-out infinite;
                    }

                    @keyframes morphShape {
                        from{
                            width: 30px; height: 30px; border-radius: 50%;
                        }
                        to{
                            width: 120px; height: 120px; border-radius: 35px;
                        }
                    }
                `}</style>
        </div>
            <div className='absolute bg-primary w-8 h-8 rounded-full'></div>
    </div>
  );
};

export default Loader
