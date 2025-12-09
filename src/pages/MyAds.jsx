import React, { useContext, useState ,useEffect} from 'react'
import { UserAuth } from '../Components/Context/Auth'
import { firestore } from '../Components/Firebase/Firebase';
import { collection,query,where,getDocs,deleteDoc,doc } from 'firebase/firestore';
const MyAds = () => {

    const {user}=UserAuth();
    const [myAds,setMyAds]=useState([]);
    const fetchMyAds = async () => {
    if (!user) return;

    const q = query(
      collection(firestore, "products"),
      where("userId", "==", user.uid)
    );

    const snap = await getDocs(q);

    const list = snap.docs.map(d => ({
      id: d.id,
      ...d.data(),
    }));

    setMyAds(list);
  };

  const deleteAd = async (id) => {
    await deleteDoc(doc(firestore, "products", id));
    fetchMyAds();  // refresh list
  };

  useEffect(() => {
    fetchMyAds();
  }, [user]);
  return (
    <div className='p-5'>
        
      <h2 className='text-2xl font-bold mb-4'>My Ads</h2>
        {myAds.length===0 && (<p>No Adds Posted yet</p>)}
       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {myAds.map(ad=>(
            <div key={ad.id } className='border rounded-lg shadow-sm p-3 relative'>

                <img src={ad.imageUrl} alt={ad.title}
              className="w-full h-40 object-cover rounded-md"/>
              <h3 className="text-lg font-semibold mt-2">{ad.title}</h3>
            <p className="text-[#002f34] font-bold">₹ {ad.price}</p>
            <div className="flex justify-between mt-3">
              <button
                onClick={() => deleteAd(ad.id)}
                className="text-red-600 font-semibold"
              >
                Delete
              </button>

              <button
                className="text-blue-600 font-semibold"
                onClick={() => alert("Edit page coming soon")}
              >
                Edit
              </button>
            </div>
            </div>
        ))}
       </div>
      
    </div>
  )
}

export default MyAds
