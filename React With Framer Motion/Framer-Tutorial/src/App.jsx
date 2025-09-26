import React from 'react'
import {motion, useScroll} from 'motion/react'

const App = () => {
    console.log(useScroll());
    const scrollYProgress = useScroll().scrollYProgress
  return (
    <div className='p-10 text-center text-white font-mono'>

        <motion.div 
        style={{
            scaleX:scrollYProgress
        }}
        className='bg-red-600 w-full h-4 fixed top-0 left-0'
        />
      <h1 className='text-5xl mb-8 font-bold'>This is Akshansh Saraf</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione rem, non porro consectetur ad aliquam architecto suscipit maxime ab molestiae tempore at deleniti, eveniet repellendus eaque vel fugiat natus laboriosam excepturi, modi cumque perferendis minus pariatur. Ipsam voluptatum, deleniti ad, porro vel iusto totam beatae voluptates repellendus ducimus dolore harum rerum ea recusandae ipsum, qui voluptatibus architecto itaque quisquam fuga dicta. Beatae, officiis facere. Tenetur ducimus assumenda suscipit sed repudiandae excepturi aliquid tempora commodi? Qui, voluptas mollitia quia saepe iusto ad modi, explicabo ea labore, adipisci natus perferendis illum illo deleniti fugiat quos alias necessitatibus. Placeat aspernatur, reprehenderit velit recusandae voluptatem sunt excepturi quasi ullam molestias voluptate corrupti iste dicta explicabo dignissimos atque dolores ducimus ea similique natus porro? Voluptatum dolorum corrupti animi sunt quos omnis accusamus sit cupiditate, excepturi asperiores ducimus qui nesciunt explicabo non, est minus architecto. Libero eum voluptas omnis ratione quisquam perspiciatis esse similique beatae ut id aliquam mollitia ducimus, qui alias quas saepe, a molestiae cupiditate adipisci ab vitae nihil repellendus. Saepe blanditiis ipsa et. Temporibus, nisi earum maiores harum nobis ipsam facilis adipisci molestias impedit dolor amet veniam tenetur natus ex, quos voluptatum. Esse animi natus pariatur aliquam, vitae placeat repellat excepturi ad neque!
        <br /> <br /> <br /> <br />
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem praesentium consequatur porro ipsum, dolores natus labore in. Dolores repellendus molestias alias sequi, necessitatibus officia illum earum autem voluptatum adipisci minima?
        <br /><br />
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit reprehenderit minima voluptatum quisquam dolore, beatae quibusdam nulla ex velit quis tempora in deleniti, rerum, accusamus labore tempore libero sed. Voluptatum, deserunt? Labore tenetur illo minus maxime saepe dicta beatae sed repellendus, voluptatum amet ullam magnam consectetur facilis nulla voluptate obcaecati autem eum, ab distinctio. Ab perspiciatis atque unde suscipit dolores debitis officiis necessitatibus earum, obcaecati assumenda recusandae blanditiis eaque facere fugiat dolore. Accusamus totam, quod iusto excepturi officiis at corporis commodi? Nesciunt deleniti nulla, porro soluta eaque totam eum consequatur sunt placeat ullam cum cumque rem voluptates, fugit perferendis recusandae animi possimus enim explicabo autem accusantium iure! Nemo delectus cum architecto distinctio, dolores possimus, ad aliquam veniam incidunt ea expedita, officia tenetur et officiis quae numquam consectetur doloribus consequuntur ex neque! Blanditiis ad nulla illo molestiae, recusandae, aliquam facilis commodi corrupti consequatur, aperiam voluptas dolore distinctio eum dicta voluptatum pariatur? Vitae quibusdam atque consequatur. Voluptatibus autem adipisci dolor natus, beatae hic nisi ex omnis eum corrupti consequuntur? Itaque minus ad dolore quia placeat consequuntur, totam labore eum, fuga consectetur aperiam minima quis eaque animi nesciunt quibusdam. Ipsam consectetur cupiditate odio aperiam, rem velit id molestias quia, dignissimos est fuga doloribus.
        <br /> <br /> <br />
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum omnis ea molestias ducimus qui assumenda aliquam asperiores quasi sequi consequatur suscipit quae dignissimos fuga tempore illo, quos ratione. Cum, quaerat.
        <br /><br /><br />
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Temporibus harum vero animi nobis, sed aspernatur aliquid nihil! Exercitationem, voluptatibus illum quod molestias quae suscipit fugit quam est? Officiis neque eligendi, magni eaque reprehenderit fugit quae? Omnis perferendis totam, tempore ab sint ipsam possimus! Perferendis excepturi neque odio voluptates dolor. Excepturi totam itaque, ea necessitatibus mollitia nulla eius dolore deleniti vel accusantium. Accusantium eveniet magni tenetur sapiente earum omnis voluptatem cupiditate odit fugiat hic ex maiores eos, commodi eum recusandae et ab iste, dolorum itaque id laborum accusamus praesentium? Harum quia asperiores voluptatibus provident alias aut. Assumenda, officiis, similique fugit perspiciatis voluptates harum, adipisci non eius suscipit et laboriosam atque ex! Quas esse eaque, quaerat magni vel voluptatem quae tempora officiis veniam id eveniet nesciunt debitis labore dicta enim eum modi, quisquam, alias at eligendi voluptatibus. Debitis quod explicabo similique pariatur dolorem quae consequatur reprehenderit. In ratione eum, iste repudiandae, porro modi laborum nobis illo officiis sed quam alias facilis, incidunt laudantium nemo quo nesciunt dignissimos expedita sapiente ex deleniti velit delectus rerum. Excepturi architecto neque optio corporis placeat dolore totam quos nemo voluptas veniam ea fuga, tempore modi dolor hic aliquam cupiditate facilis atque aut dignissimos possimus natus in! Harum!
      </p>
    </div>
  )
}

export default App
