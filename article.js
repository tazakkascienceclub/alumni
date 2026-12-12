/* Data netral bahasa dari artikel (Tabel 1-3, referensi) dan perender naskah */
window.DATA = {
 // [kode, artikel, partisipan, strategi aktif, strategi pasif] - Tabel 1
 t1: [["M9",12,333,"S1, S7–S9, S12","S16"],["M1",11,217,"S1, S4","S16"],["M8",10,342,"S11, S12, S14","S13, S17"],["M10",10,332,"S5, S12","S16"],["M14",9,47,"S14, S15",""],["M2",7,43,"S1–S4, S6, S9, S10",""],["M4",7,190,"S1, S2, S7, S8","S16"],["M5",5,157,"S11, S12","S13, S16"],["M6",5,326,"S10, S12","S16"],["M13",5,240,"S5, S6, S15",""],["M11",4,139,"S9, S11","S17"],["M12",4,9,"","S13"],["M3",3,11,"S1–S3, S8, S9, S15",""],["M7",3,9,"S7","S13, S16"],["M15",1,6,"","S13, S16"]],
 // [artikel, partisipan] - Tabel 2
 t2: [[20,393],[13,366],[6,303],[7,164],[9,329]],
 // [rumpun, artikel, partisipan, kualitatif, masalah] - Tabel 3
 t3: [["F1",7,178,48,["M1","M2","M3","M4","M9"]],["F2",8,189,34,["M2","M3","M4","M6","M7","M9","M11"]],["F3",6,173,43,["M1","M2","M5","M8","M10","M11","M13"]],["F4",6,303,18,["M5","M6","M8","M9","M10"]],["F5",9,47,47,["M3","M8","M13","M14"]],["P1",6,160,30,["M5","M7","M8","M11","M12","M15"]],["P2",8,325,40,["M1","M4","M5","M6","M7","M9","M10","M15"]]],
 refs: [
 "Goffman E., Asylums: Essays on the Social Situation of Mental Patients and Other Inmates, Anchor Books, New York, 1961.",
 "Furqon M., Syafruddin, Nursaptini and Su'ud, Perubahan Pola Perilaku Religius Santri Alumni MAN IC Lombok Timur, Sosio Edukasi: Jurnal Studi Masyarakat dan Pendidikan, 8(1) (2024) 17–33. https://doi.org/10.29408/sosedu.v8i1.26457",
 "Anggrayani D., Asrori M., Kawakib A.N. and Firmansyah H.F.H., Dinamika Regulasi Diri Alumni Pondok Pesantren dalam Mempertahankan Identitas Santri melalui Pendidikan Pesantren (Studi Kasus di Pondok Modern Darussalam Gontor), Jurnal Education and Development, 14(2) (2026) 894–899. https://doi.org/10.37081/ed.v14i2.7784",
 "Ilmiyah N., Hanum N.A., Zuhrin A. and Afwadzi B., The Dynamics of Santri Identity in the Digital Era: A Psychosocial Analysis of the Influence of Virtual Toxicity on the Identity Crisis among Alumni of Islamic Boarding Schools, An-Nida': Journal of Islamic Thought, 50(1) (2026) 45–67. https://doi.org/10.24014/an-nida.v50i1.38659",
 "Robbika N.A., Komitmen Religiusitas Mahasiswa Alumni Pondok Pesantren di Perguruan Tinggi Umum, Jurnal Pendidikan Indonesia, 5(11) (2024) 1465–1479. https://doi.org/10.59141/japendi.v5i11.5926",
 "Al Farisi S., Hasanah L.A. and Oktafiana S., Santri Adaptation Strategies in Higher Education from a Social Studies Learning Perspective, SOCIALE: International Journal of Social Studies, 3(2) (2026) 135–144. https://doi.org/10.19105/sociale.v3i2.24828",
 "Bastaman W.W., Machmudi Y. and Pradjoko D., Regeneration of Pesantren Educational Ideas: A Study of the Alumni Network of Daar el-Qolam Islamic Boarding School, Journal La Edusci, 7(5) (2026) 1205–1213. https://doi.org/10.37899/journallaedusci.v7i5.3315",
 "A'yun N.I.Q., Praktik Spiritual sebagai Mekanisme Healing Alumni Pesantren dalam Menghadapi Lingkungan Sosial Baru, Jurnal Ilmiah Penelitian Mahasiswa (JIPM), 4(3) (2026) 555–565. https://doi.org/10.61722/jipm.v4i3.2408",
 "Azmi Z.U. and Hanif M., The Sociology of New Students' Adaptation at Pondok Pesantren Modern Elfira 2 Purwokerto: A Study of Culture Shock, Friendship Networks, and the Formation of Religious Identity, Dialektika: Jurnal Pendidikan Agama Islam, 4(2) (2026) 96–111. https://doi.org/10.35905/dialektika.v4i2.17084",
 "Rimayati E., Dewi W.N.A., Wahidin W., Rahmi A. and Ali W., Transformation Towards Excellence: Narrative of Experiences and Coping Strategies Based on Nonformal Educational Values of Islamic Boarding School Students with KIP Scholarships, Journal of Nonformal Education, 12(2) (2026) 412–420. https://doi.org/10.15294/jone.v12i2.57501",
 "Delima M.P., Rahmadi S., Laeli S.N., Hidayah A.N., Mufidah A. and Utami R.B., Dinamika Keberlanjutan Akhlak Alumni Pesantren: Peran Kebiasaan, Lingkungan Sosial, dan Dukungan Komunitas, Journal of Psychology and Treatment, 5(2) (2026) 15–33. https://doi.org/10.53088/jpt.v5i2.2633",
 "Nidhom M.R.I., Zahid A. and Nuzulunni'mah, Penyimpangan Sosial Alumni Santri Pondok Pesantren: Studi Fenomenologi pada Mahasiswa, Al-Qalb: Jurnal Psikologi Islam, 17(1) (2026) 90–103. https://doi.org/10.15548/13642",
 "Hamdi A. and Suud F.M., Strategies for New Students of Islamic Boarding School Alumni in Overcoming Culture Shock in Higher Education, AFKARINA: Jurnal Pendidikan Agama Islam, 11(1) (2026) 203–217. https://doi.org/10.33650/afkarina.v11i1.15558",
 "Mustofa, Marijan K., Romadhoni M. and Setiawan B., How to Deal and Negotiate with the Campus Environment? Female Students' Experiences in Reconstructing Gender Identity, Journal of Ethnic and Cultural Studies, 10(3) (2023) 18–34. https://doi.org/10.29333/ejecs/1618",
 "Hanafi M.A., Muhlisin S. and Hakiem N., Pengaruh Literasi Keuangan Syariah dan Religiusitas terhadap Perilaku Konsumtif pada Alumni Angkatan ke-19 Pesantren Modern Daarul Uluum Lido, Jurnal Kajian Islam dan Sosial Keagamaan, 3(1) (2025) 198–204. https://jurnal.ittc.web.id/index.php/jkis/index",
 "Amalia I., Rahmi J. and Geubrina M., The Identity Crisis of Islamic Boarding School Students in the Flow of Socio-Cultural Change, Edudeena: Journal of Islamic Religious Education, 9(1) (2025) 77–92. https://doi.org/10.30762/edudeena.v9i1.4708",
 "Syukur M., Rifal, Amirullah and Widyawati F., Santri Education Problems at Darul Huffadh Islamic Boarding School in Bone Regency, Sulawesi Selatan, Indonesia, in: Proceedings of the 3rd International Conference on Social Sciences (ICSS 2020), Advances in Social Science, Education and Humanities Research, Vol. 473, Atlantis Press, 2020, pp. 530–533. https://doi.org/10.2991/assehr.k.201014.116",
 "Ting-Toomey S. and Dorjee T., Communicating Across Cultures, 2nd ed., The Guilford Press, New York, 2018.",
 "Goffman E., Stigma: Notes on the Management of Spoiled Identity, Prentice-Hall, Englewood Cliffs, NJ, 1963.",
 "Marcia J.E., Development and Validation of Ego-Identity Status, Journal of Personality and Social Psychology, 3(5) (1966) 551–558. https://doi.org/10.1037/h0023281",
 "Berry J.W., Immigration, Acculturation, and Adaptation, Applied Psychology: An International Review, 46(1) (1997) 5–34. https://doi.org/10.1111/j.1464-0597.1997.tb01087.x",
 "Susanto H. and Muzakki M., Perubahan Perilaku Santri (Studi Kasus Alumni Pondok Pesantren Salafiyah di Desa Langkap Kecamatan Besuki Kabupaten Situbondo), ISTAWA: Jurnal Pendidikan Islam, 2(1) (2016) 1–42. https://doi.org/10.24269/ijpi.v2i1.361",
 "Thomas J. and Harden A., Methods for the Thematic Synthesis of Qualitative Research in Systematic Reviews, BMC Medical Research Methodology, 8 (2008) 45. https://doi.org/10.1186/1471-2288-8-45",
 "Page M.J., McKenzie J.E., Bossuyt P.M., Boutron I., Hoffmann T.C., Mulrow C.D., et al., The PRISMA 2020 Statement: An Updated Guideline for Reporting Systematic Reviews, BMJ, 372 (2021) n71. https://doi.org/10.1136/bmj.n71",
 "Abidin Z. and Sirojuddin A., Tradisi Pendidikan Pesantren dalam Mengembangkan Jiwa Kepemimpinan Profetik, Munaddhomah: Jurnal Manajemen Pendidikan Islam, 5(1) (2024) 84–97. https://doi.org/10.31538/munaddhomah.v5i1.773",
 "Hanifah S.U. and Wardana A., Perubahan Cara Pemanfaatan Waktu Luang Mahasiswa Alumni Pondok Pesantren di Yogyakarta, Dimensia: Jurnal Kajian Sosiologi, 11(2) (2022) 75–83. https://doi.org/10.21831/dimensia.v11i2.59270",
 "Af'idah I.N. and Nisfa N.L., Pesantren Graduates and Social Mobility in the Global Era: Roles and Challenges, Santri: Journal of Pesantren and Fiqh Sosial, 6(1) (2025) 81–94. https://doi.org/10.35878/santri.v6i1.1694",
 "Makinuddin M. and Muizzuddin M., Kitab Kuning Learning as Social Capital: The Role of Pesantren Mambaus Sholihin Gresik Alumni in Preserving Islamic Heritage in Madura, al-Ulum: Journal of Islamic Education, Research and Thought, 13(1) (2026) 73–80. https://doi.org/10.31102/alulum.13.1.2026.73-80",
 "Maulida S.A., Problematika Penurunan Kedisiplinan Beribadah Alumni Pesantren Ar-Raudhatul Hasanah Medan, Jurnal Mudarrisuna: Media Kajian Pendidikan Agama Islam, 14(3) (2024) 381–397. https://doi.org/10.22373/jm.v14i3.23498",
 "Muttaqin A., Achlami H.S. M., Isnaeni A. and Khairullah, Empowering Communities through the Living Qur'an: Alumni Contributions from a Qur'anic Boarding School in Indonesia, IJNI: International Journal of Nusantara Islam, 14(1) (2026) 217–232. https://doi.org/10.15575/ijni.v14i1.48129",
 "Nisa N.S. and Suprihartini T., Memahami Pengalaman Alumni Pesantren dalam Beradaptasi dengan Lingkungan di Luar Pesantren [Understanding the Experience of Pesantren Alumni in Adaptation with Environment beyond Pesantren], Interaksi Online, 4(3) (2016) 1–11. https://ejournal3.undip.ac.id/index.php/interaksi-online/article/view/11861",
 "Taufik M., Kontribusi Alumni Pondok Pesantren dalam Pembentukan Nilai-Nilai Islami pada Masyarakat Desa Melai, Akademika: Jurnal Keagamaan dan Pendidikan, 21(1) (2025) 95–108. https://doi.org/10.56633/jkp.v21i1.1095",
 "Yasin N.A., Yaqin M.N. and Pramuja A., Revitalisasi Kultur Pesantren dan Sosial di Masyarakat melalui Kegiatan Alumni: Studi Kasus Organisasi CENDANA (Cendekiawan Muda Nurul Amin), Jurnal Masyarakat Madani Indonesia, 4(2) (2025) 101–113. https://doi.org/10.59025/07e11w95",
 "Hardi E.A., Masnidar and Anita E., Philanthropy and Sustainable Compassion: An Evidence of Charity Activism in Alumni Association of Islamic Boarding School, Inferensi: Jurnal Penelitian Sosial Keagamaan, 15(2) (2021) 337–360. https://doi.org/10.18326/infsl3.v15i2.337-360; https://inferensi.iainsalatiga.ac.id/index.php/inferensi/article/view/5603"
]
};
(function(){
 const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
 // sitasi [2], [4,5], [13–15], [2, p. 25] menjadi tombol menuju referensi
 const cite = s => s.replace(/\[(\d+)([^\]<]*)\]/g, (m,n,rest) => '<button class="cite" data-ref="'+n+'"><bdi>['+n+rest+']</bdi></button>');
 function table(n, T){
  const h=T.heads, d=window.DATA; let head, rows;
  if(n===1){ head=[h.code,h.cluster,h.art,h.part,h.ans];
   rows=d.t1.map(r=>['<bdi>'+r[0]+'</bdi>',T.problems[r[0]],r[1],r[2],'<bdi dir="ltr">'+(r[3]||h.none)+' / '+(r[4]||'–')+'</bdi>']); }
  if(n===2){ head=[h.no,h.dir,h.looks,h.art,h.part];
   rows=d.t2.map((r,i)=>[i+1,T.directions[i][0],T.directions[i][1],r[0],r[1]]); }
  if(n===3){ head=[h.fam,h.master,h.art,h.qual,h.probs];
   rows=d.t3.map(r=>['<b><bdi>'+r[0]+'</bdi></b> '+T.families[r[0]][0],T.families[r[0]][1],r[1],r[2]+' ('+r[3]+')','<bdi dir="ltr">'+r[4].join(", ")+'</bdi>']); }
  return '<div class="tblwrap"><table><thead><tr>'+head.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 }
 window.Article = {
  table,
  render(lang){
   const T=TX[lang], U=I18N[lang];
   const secs=[{id:"abs",n:"",t:U.abstract,html:T.abstract.map(p=>'<p>'+p+'</p>').join('')+'<p class="kw"><b>'+U.keywords+':</b> '+T.keywords.join(lang==="ar"?"؛ ":"; ")+'</p>'}];
   T.chapters.forEach((c,i)=>{
    const html=c.b.map(b=>{
     if(b[0]==="p") return '<p>'+cite(b[1])+'</p>';
     if(b[0]==="h") return '<h3 id="s'+b[1].replace('.','-')+'"><bdi>'+b[1]+'</bdi> '+b[2]+'</h3>';
     if(b[0]==="fig") return '<figure><button class="figbtn" data-img="'+b[1]+'"><img src="img/fig'+b[1]+'.jpg" alt="'+T.figures[b[1]-1]+'"></button><figcaption><b>'+U.figure+' '+b[1]+'.</b> '+T.figures[b[1]-1]+(lang!=="en"?' <small>'+U.figlang+'</small>':'')+'</figcaption></figure>';
     return '<div class="tbl"><p class="tcap"><b>'+U.table+' '+b[1]+'.</b> '+T.tables[b[1]-1]+'</p>'+table(b[1],T)+'<p class="tnote">'+T.notes[b[1]-1]+'</p></div>';
    }).join('');
    secs.push({id:"c"+(i+1),n:i+1,t:c.t,html});
   });
   secs.push({id:"refs",n:"",t:U.references,html:'<ol class="refs" dir="ltr" lang="en">'+DATA.refs.map((r,i)=>'<li id="ref'+(i+1)+'">'+esc(r).replace(/https?:\/\/[^\s;]+/g,u=>'<a href="'+u+'" target="_blank" rel="noopener">'+u+'</a>')+'</li>').join('')+'</ol>'});
   return secs;
  }
 };
})();
