/* Three-language content and textbook-aligned animal definitions. No network requests. */
(() => {
  'use strict';
  const ml = (ms, zh, en) => ({ ms, zh, en });
  const text = {
    title: ml('Kitar Hidup Haiwan', '动物的生命周期', 'Animal Life Cycles'),
    subtitle: ml('Sains Tahun 2 · Unit 4: Haiwan', '二年级科学 · 单元四：动物', 'Year 2 Science · Unit 4: Animals'),
    language: ml('Bahasa', '语言', 'Language'), animals: ml('Pilih haiwan', '选择动物', 'Choose an animal'),
    fullscreen: ml('Skrin penuh', '全屏', 'Full screen'), exitFullscreen: ml('Keluar penuh', '退出全屏', 'Exit full screen'),
    sound: ml('Bunyi', '音效', 'Sound'), muted: ml('Bunyi dimatikan', '音效关闭', 'Sound off'),
    soundOn: ml('Bunyi dihidupkan', '音效开启', 'Sound on'),
    music: ml('Muzik', '音乐', 'Music'), musicOn: ml('Muzik dihidupkan', '音乐开启', 'Music on'), musicOff: ml('Muzik dimatikan', '音乐关闭', 'Music off'),
    help: ml('Cara Guna', '使用方法', 'How to use'), teacher: ml('Panduan Guru', '教师指南', 'Teacher guide'),
    reset: ml('Reset', '重置', 'Reset'), close: ml('Tutup', '关闭', 'Close'), backLab: ml('Kembali ke makmal', '返回实验室', 'Back to the lab'),
    observeHint: ml('Pilih peringkat dan perhatikan perubahan haiwan.', '选择生长阶段，观察动物的变化。', 'Choose a stage and observe how the animal changes.'),
    interactAnimal: ml('Klik atau tekan Enter untuk melihat gerakan semula jadi.', '点击或按 Enter，观察动物的自然动作。', 'Click or press Enter to see a natural action.'),
    assetCredits: ml('Kredit bahan dan lesen', '素材来源与许可', 'Asset credits and licences'),
    stages: ml('Peringkat tumbesaran', '生长阶段', 'Growth stages'), stage: ml('Peringkat', '阶段', 'Stage'),
    previous: ml('Sebelum', '上一步', 'Previous'), next: ml('Seterusnya', '下一步', 'Next'),
    auto: ml('Main Auto', '自动播放', 'Auto play'), pause: ml('Jeda', '暂停', 'Pause'), resume: ml('Teruskan', '继续播放', 'Resume'), replay: ml('Main Semula', '重新播放', 'Replay'),
    cycle: ml('Kitar hidup lengkap', '完整生命周期', 'Complete life cycle'),
    nextGeneration: ml('Haiwan dewasa membiak. Generasi baharu bermula.', '成年动物繁殖，下一代的生命周期开始。', 'Adult animals reproduce. A new generation begins.'),
    laid: ml('Telur generasi baharu', '下一代的卵', 'Eggs of the next generation'), born: ml('Anak generasi baharu', '下一代的幼崽', 'Young of the next generation'),
    water: ml('Keratan rentas kolam · Di dalam air', '池塘剖面 · 水中', 'Pond cross-section · In the water'),
    garden: ml('Taman · Pada daun dan ranting', '花园 · 叶片与树枝', 'Garden · On leaves and branches'),
    farm: ml('Ladang · Tumbesaran lembu', '农场 · 牛的成长', 'Farm · Growing cattle'),
    coop: ml('Reban · Sarang yang selamat', '鸡舍 · 安全的鸡窝', 'Coop · A sheltered nest'),
    footer: ml('Kendalikan · Perhatikan · Fahami', '动手操作 · 观察变化 · 理解过程', 'Control · Observe · Understand'),
    simulation: ml('Simulasi pembelajaran', '教学示意模拟', 'Learning simulation'),
    helpSteps: ml([
      'Pilih haiwan untuk melihat kitar hidupnya.',
      'Klik mana-mana peringkat, Sebelum atau Seterusnya untuk memerhatikan perubahan badan.',
      'Main Auto menunjukkan setiap peringkat selama 6 saat. Perubahan mengambil masa sehingga 2.5 saat. Jeda menghentikan animasi; Teruskan menyambung dari tempat yang sama. Bunyi dan Muzik boleh dikawal berasingan.',
      'Selepas peringkat terakhir, ikut anak panah dalam rajah kitar hidup. Main Semula mengulang pemerhatian; Reset kembali ke permulaan.',
      'Selepas perubahan selesai, klik haiwan atau tekan Enter untuk melihat gerakan semula jadi. Klik berulang tidak menindihkan gerakan.'
    ], [
      '选择一种动物，观察它的生命周期。',
      '点击任意阶段、“上一步”或“下一步”，观察身体的变化。',
      '“自动播放”让每阶段停留六秒，成长动画最多约 2.5 秒。“暂停”停止动画；“继续播放”从相同位置恢复。音效与音乐可独立开关。',
      '最后阶段完成后，观察完整生命周期图的循环箭头。“重新播放”再次观察；“重置”返回初始状态。',
      '阶段变化完成后，点击动物或按 Enter，可观察自然动作。连续点击不会叠加动作。'
    ], [
      'Choose an animal to explore its life cycle.',
      'Select a stage, Previous or Next to observe changes in its body.',
      'Auto play shows each stage for 6 seconds, with up to 2.5 seconds of change. Pause stops the animation; Resume continues from the same point. Sound and Music have separate controls.',
      'After the final stage, follow the arrows in the complete life cycle. Replay repeats the observation; Reset returns to the beginning.',
      'After the stage change, click the animal or press Enter to see a natural action. Repeated clicks do not stack actions.'
    ]),
    teacherScope: ml('Buku Teks Sains Tahun 2 SK, Unit 4: Haiwan. Halaman bercetak 45–48 (halaman PDF 52–55). SP 4.1.5 dan 4.1.7.', '依据 SK 二年级科学课本单元四，印刷页 45–48（PDF 第 52–55 页），学习标准 4.1.5、4.1.7。', 'SK Year 2 Science textbook, Unit 4: Animals. Printed pages 45–48 (PDF pages 52–55), learning standards 4.1.5 and 4.1.7.'),
    teacherQuestions: ml('Tanya: Apakah yang berubah pada badan haiwan? Adakah anak menyerupai induknya? Mengapakah anak panah kembali ke peringkat pertama?', '提问：动物身体有什么变化？幼体像亲代吗？为什么箭头回到第一阶段？', 'Ask: What changes in the animal’s body? Does the young animal resemble its parent? Why does the arrow return to the first stage?'),
    assumptionsTitle: ml('Nota simulasi', '模拟说明', 'About the simulation'),
    assumptions: ml('Animasi ialah model pengajaran, bukan tempoh tumbesaran sebenar. Telur ayam dianggap telah disenyawakan dan mempunyai keadaan sesuai untuk menetas. Peringkat anak katak boleh masih mempunyai ekor pendek. Haiwan dewasa kekal dewasa apabila menghasilkan generasi baharu.', '动画是教学示意，不表示真实生长时间。鸡蛋假定已受精，且具备适宜孵化的条件。幼蛙可以仍有短尾。成年动物繁殖下一代后仍是成年动物。', 'Animations are teaching models, not real growth times. The chicken egg is assumed to be fertilised with suitable hatching conditions. A young frog may still have a short tail. Adults remain adults when they produce a new generation.'),
    reduced: ml('Tetapan kurangkan gerakan peranti dihormati: perubahan utama masih ditunjukkan tanpa gerakan berterusan.', '遵循设备的“减少动画”设置：保留关键形态变化，停止持续运动。', 'Your device’s reduced motion setting is respected: key changes remain visible without continuous movement.'),
    references: ml('Rujukan reka bentuk', '设计参考', 'Design reference'),
    teacherActivity: ml('Minta murid bandingkan peringkat awal dan dewasa. Perhatikan kaki dan ekor katak, sayap kupu-kupu, penetasan ayam serta perubahan saiz dan bentuk anak lembu.', '请学生比较幼体与成体，重点观察青蛙的四肢和尾巴、蝴蝶的翅膀、鸡蛋孵化，以及小牛体形和比例的变化。', 'Ask pupils to compare the young and adult stages. Focus on the frog’s legs and tail, butterfly wings, the hatching chick, and the calf’s changing size and proportions.')
  };
  const animals = {
    frog: {
      name: ml('Katak', '青蛙', 'Frog'), title: ml('Kitar Hidup Katak', '青蛙的生命周期', 'Life cycle of a frog'), note: 'water', pages: '45, 47',
      stages: [ml('Telur','卵','Eggs'),ml('Berudu','蝌蚪','Tadpole'),ml('Anak katak','幼蛙','Young frog'),ml('Katak dewasa','成年青蛙','Adult frog')],
      hints: [ml('Katak bertelur di dalam air.','青蛙在水中产卵。','Frogs lay eggs in water.'),ml('Telur katak menetas dan menjadi berudu.','蛙卵孵化，变成蝌蚪。','Frog eggs hatch into tadpoles.'),ml('Kaki tumbuh dan ekor menjadi semakin pendek.','四肢逐渐长出，尾巴慢慢缩短。','Legs grow and the tail becomes shorter.'),ml('Anak katak membesar menjadi katak dewasa.','幼蛙长大成为成年青蛙。','A young frog grows into an adult frog.')],
      teacher: ml('Halaman 45 dan 47; SP 4.1.5. Perhatikan kaki belakang tumbuh dahulu, diikuti kaki hadapan. Ekor beransur pendek. Berudu tidak menyerupai katak dewasa.', '第 45、47 页，标准 4.1.5。观察后腿先长出、前腿随后长出及尾巴逐渐缩短。蝌蚪外形不像成年青蛙。', 'Pages 45 and 47; standard 4.1.5. Observe hind legs growing before front legs and the tail gradually shortening. A tadpole looks different from an adult frog.')
    },
    butterfly: {
      name: ml('Kupu-kupu', '蝴蝶', 'Butterfly'), title: ml('Kitar Hidup Kupu-kupu', '蝴蝶的生命周期', 'Life cycle of a butterfly'), note: 'garden', pages: '46, 48',
      stages: [ml('Telur','卵','Egg'),ml('Beluncas','毛毛虫','Caterpillar'),ml('Pupa','蛹','Pupa'),ml('Kupu-kupu dewasa','成年蝴蝶','Adult butterfly')],
      hints: [ml('Telur kupu-kupu menetas.','蝴蝶的卵开始孵化。','A butterfly egg hatches.'),ml('Beluncas makan daun dan membesar.','毛毛虫吃叶子，逐渐长大。','The caterpillar eats leaves and grows.'),ml('Beluncas berubah menjadi pupa.','毛毛虫变成蛹。','The caterpillar changes into a pupa.'),ml('Kupu-kupu dewasa keluar daripada pupa.','成年蝴蝶从蛹中爬出来。','An adult butterfly emerges from the pupa.')],
      teacher: ml('Halaman 46 (Saya Uji) dan 48 (soalan 6); SP 4.1.7. Beluncas juga disebut larva. Model menunjukkan jenis kupu-kupu swallowtail hijau dengan sayap kuning berjalur gelap. Pupa terbentuk melalui persalinan kulit, bukan kepompong tebal. Halaman 48 juga menggunakan istilah rama-rama.', '第 46 页 Saya Uji、第 48 页第 6 题，标准 4.1.7。Beluncas 也称 larva。本示意采用绿色幼虫、黄底深纹翅膀的凤蝶类型；蛹经蜕皮形成，不是厚重蚕茧。第 48 页也使用 rama-rama 一词。', 'Page 46 (Saya Uji) and page 48 (question 6); standard 4.1.7. Beluncas is also called a larva. This model uses a swallowtail type with a green caterpillar and yellow, dark-banded wings. The pupa forms by moulting, rather than inside a thick cocoon. Page 48 also uses the term rama-rama.')
    },
    cow: {
      name: ml('Lembu', '牛', 'Cow'), title: ml('Kitar Hidup Lembu', '牛的生命周期', 'Life cycle of a cow'), note: 'farm', pages: '46, 47',
      stages: [ml('Anak lembu baru lahir','刚出生的小牛','Newborn calf'),ml('Anak lembu','小牛','Calf'),ml('Lembu dewasa','成年牛','Adult cow')],
      hints: [ml('Lembu melahirkan anak.','牛以产仔的方式繁殖。','Cows give birth to live young.'),ml('Anak lembu membesar.','小牛逐渐长大。','The calf grows.'),ml('Anak lembu membesar menjadi lembu dewasa.','小牛长大成为成年牛。','A calf grows into an adult cow.')],
      teacher: ml('Halaman 46 dan 47. Kekalkan tiga peringkat dalam buku teks. Anak lembu menyerupai induknya. Bezakan melahirkan anak daripada bertelur. Corak bulu yang sama menandakan anak lembu yang sama sedang membesar.', '第 46、47 页，保持课本三个阶段。小牛外形像亲代。区分产仔与产卵。各阶段保持相同花纹，表示同一只小牛逐渐长大。', 'Pages 46 and 47. Keep the textbook’s three stages. A calf resembles its parent. Contrast live birth with egg laying. The same coat markings identify the calf as it grows.')
    },
    chicken: {
      name: ml('Ayam', '鸡', 'Chicken'), title: ml('Kitar Hidup Ayam', '鸡的生命周期', 'Life cycle of a chicken'), note: 'coop', pages: '48',
      stages: [ml('Telur','鸡蛋','Egg'),ml('Telur menetas','鸡蛋孵化','Hatching egg'),ml('Anak ayam','小鸡','Chick'),ml('Ayam dewasa','成年鸡','Adult chicken')],
      hints: [ml('Ayam membiak dengan cara bertelur.','鸡以产卵的方式繁殖。','Chickens reproduce by laying eggs.'),ml('Telur ayam mula menetas.','鸡蛋开始孵化。','The egg begins to hatch.'),ml('Anak ayam keluar daripada telur dan membesar.','小鸡破壳而出，逐渐长大。','The chick comes out of the egg and grows.'),ml('Anak ayam membesar menjadi ayam dewasa.','小鸡长大成为成年鸡。','A chick grows into an adult chicken.')],
      teacher: ml('Halaman 48, Saya Jawab soalan 4. Ikuti urutan telur → telur menetas → anak ayam → ayam dewasa. Model dewasa ialah ayam betina yang boleh menghasilkan telur generasi baharu.', '第 48 页 Saya Jawab 第 4 题。顺序为鸡蛋→鸡蛋孵化→小鸡→成年鸡。成年模型采用母鸡，以正确表达产下下一代鸡蛋。', 'Page 48, Saya Jawab question 4. Follow egg → hatching egg → chick → adult chicken. The adult model is a hen so that laying eggs of the next generation is represented correctly.')
    }
  };
  window.LifeContent = Object.freeze({text, animals});
})();
