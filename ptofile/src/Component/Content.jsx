
const name ="Rafka Umar Fadilah"

function Content(props) {
return (
<div className='flex  overflow-hidden'>
   <img src="/gambar.jpeg" className=' mt-20 absolute inset-0 w-full h-full object-cover opacity-50' ></img>
   <div className=' drop-shadow-2xl  mt-25 pl-3 flex flex-col'>
    <p className='text-2xl font-serif text-orange-300 text-left drop-shadow-2xl'>{name}</p>
    <p className='drop-shadow font-serif text-orange-300 text-left '>Umur: 17</p>
    <p className='drop-shadow font-serif text-orange-300 text-left '>Tempat/Tanggal lahir: Garut,21 November 2026</p>
    <p className='drop-shadow font-serif text-orange-300 text-left '>Jenis Kelamin: Laki Laki</p>
    <p className='drop-shadow font-serif text-orange-300 text-left '>Alamat: Perumahan Taman setia Mekar RT.05, Rw.19</p>
    <p className='drop-shadow font-serif text-orange-300 text-left '>Sekolah: SMK ALmuhadjirin</p>
    <p className='drop-shadow font-serif text-orange-300 text-left '>Jurusan: RPL</p>
    <p className='drop-shadow font-serif text-orange-300 text-left '>Hobi:Gambar,game,masak</p>
    <p className='drop-shadow font-serif text-orange-300 text-left '>Cita Cita: Animator,kantoran</p>
    <div className="mt-25 ml-113">
        <i className="drop-shadow text-white opacity-50">{props.Content}</i>
    </div>
</div>

    </div>


);
};
export default Content;