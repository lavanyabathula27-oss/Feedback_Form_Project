 import React, { useEffect } from 'react'
 import { useState } from 'react'
 
const emptyForm={
  name : '',
  email: '',
  topic: '',
  rating: '',
  review :''

}


const inputClasses ='mb-4 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:border-orange-500 text-pink-800 '
        
 const labelClasses ='mb-1 block text-sm font-medium text-black-300'


const Feedback = ({addFeedback,data}) => {

const [feedbacks, setFeedbacks] = useState(emptyForm)

const isFornValid = 
  feedbacks.name &&
  feedbacks.email &&
  feedbacks.topic &&
  feedbacks.rating &&
  feedbacks.review ;

const onChangeHandler=(e)=>{
setFeedbacks({...feedbacks, [e.target.name]: e.target.value})
console.log(feedbacks)
}

const onSubmitHandler=(e)=>{
  e.preventDefault()
  addFeedback(feedbacks)
setFeedbacks(emptyForm) 
}

   return (
      <div className='mx-auto max-w-xl'>
     <form onSubmit={onSubmitHandler}  className='rounded-xl bg-white p-6 shadow-xl'>

         <h2 className='font-bold text-2xl mb-4 text-pink-700'>FEEDBACK FORM</h2>

         <label className={labelClasses}>Name</label>
         <input className={inputClasses} type='text' placeholder='enter your name' value={feedbacks.name} name='name' onChange={onChangeHandler}/>
     
         <label className={labelClasses}>Email</label>
         <input  className={inputClasses} type='email' placeholder='abc@gmail.com' value={feedbacks.email} name='email' onChange={onChangeHandler}/>
         
         <label className={labelClasses}>Topic</label>
         <select  className={inputClasses} value={feedbacks.topic} name='topic' onChange={onChangeHandler}> 
                 <option value=''> Select a topic </option>
                 <option value='C'> C  </option>
                 <option value='C++'> C++ </option>
                 <option value='Javascript'> JAVASCRIPT </option>
                 <option value='Python'> PYTHON </option>
                 <option value='Java'> JAVA  </option>    
          </select>

        <label className="mb-1 block text-sm font-medium">Rating</label>

           <div className="mb-4 flex gap-2">

              {[1, 2, 3, 4, 5].map((num) => (

                <button
                  key={num}
                  type="button"
                  onClick={() =>
                  setFeedbacks({ ...feedbacks, rating: num })
              }
                 className={`text-3xl transition hover:scale-110 ${
                     num <= feedbacks.rating
                     ? "text-pink-400"
                     : "text-pink-300"
                   }`} >
                    
                {num <= feedbacks.rating ? "★" : "☆"}
                
               </button>
            ))}

        </div>

         <label className={labelClasses}>Feedback</label>
         <textarea rows={3}  className={inputClasses} placeholder='write your feedback' value={feedbacks.review} name='review' onChange={onChangeHandler}/>


   <button type='submit' disabled={!isFornValid} className='mt-2 w-full border bg-pink-700 py-2 rounded-lg font-medium text-white transition hover:bg-pink-800' >  Submit </button>
  
     </form >

<div className='mt-6 space-y-3'>

    {data.map(info=>(
     <div
      key = {info.id} >
<div className='rounded-xl bg-white p-4 shadow'>
        
<h3 className='text-lg font-semibold text-gray-800'> {info.name} <span className='text-gray-700 text-xs'> {info.email}</span></h3>
<p className='mb-1 text-sm  font-medium text-pink-900'> {info.topic} <span className="ml-2 text-yellow-500">
    {"★".repeat(info.rating)}
  </span> </p>
<p  className='max-h-20 overflow-y-auto text-gray-700'>{info.review}</p>
</div>
        
     </div> 
    ))}
 </div>
    
   </div> 
   
 )
 }
 
 export default Feedback
 
 
 
