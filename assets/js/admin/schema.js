// Feature configuration: add fields here, not in HTML pages.
const f=(key,label,type='text',options)=>({key,label,type,options});
const media=f('images','Gambar','list-media');
export const groups={
 'Data Pribadi':[{path:'identity',fields:[f('name','Nama lengkap'),f('role','Professional headline'),f('location','Domisili'),f('email','Email publik','email'),f('phone','Telepon'),f('linkedin','LinkedIn','url'),f('languages','Bahasa'),f('photo','Foto profil','media'),f('cv','CV PDF','media')]},{path:'',fields:[f('profile','Tentang saya','textarea')]},{path:'website',fields:[f('heroIntro','Perkenalan beranda','textarea'),f('contactIntro','Deskripsi kontak','textarea')]}],
 'Data Akademik':[{path:'educationInfo',fields:[f('institution','Institusi'),f('degree','Jenjang dan program studi'),f('concentration','Konsentrasi'),f('period','Periode'),f('alternatePeriod','Periode alternatif (cadangan)'),f('gpa','IPK')]},{path:'',fields:[f('education','Mata kuliah relevan (pisahkan koma)','textarea')]}],
 'Keahlian':[{path:'skills',repeat:true,fields:[f('title','Kategori'),f('items','Keahlian (satu per baris)','lines')]}],
 'Pengalaman':[{path:'experience',repeat:true,fields:[f('name','Perusahaan / organisasi'),f('org','Institusi induk'),f('role','Jabatan'),f('date','Periode'),f('abbr','Singkatan'),f('kind','Kategori','select',[['work','Profesional'],['org','Organisasi']]),f('impact','Pencapaian (cadangan)'),f('details','Deskripsi (satu paragraf per baris)','lines')]}],
 'Prestasi & Sertifikasi':[{path:'awards',repeat:true,fields:[f('title','Judul prestasi'),f('year','Tahun'),media]},{path:'certification',fields:[f('title','Judul sertifikasi'),f('institution','Penerbit'),f('period','Masa berlaku'),media,f('documents','Dokumen PDF','documents')]},{path:'',fields:[f('cert','Kompetensi (pisahkan koma)','textarea')]}],
 'Daftar Proyek':[{path:'projects',repeat:true,fields:[f('title','Judul'),f('cat','Kategori'),f('sub','Subjudul'),f('desc','Deskripsi','textarea'),f('result','Hasil'),f('idx','Pengalaman terkait','experience'),f('style','Ilustrasi','select',['crm','growth','creative','web','journal','event','stage'].map(x=>[x,x]))]}],
 'Tampilan':[{path:'website',fields:[f('showProjects','Tampilkan portofolio','checkbox'),f('showStats','Tampilkan statistik','checkbox'),f('showAffiliations','Tampilkan afiliasi','checkbox'),f('affiliations','Afiliasi','lines'),f('title','Judul website'),f('description','Meta description','textarea')]}],
 'Statistik':[{path:'stats',repeat:true,tuple:true,fields:[f(0,'Nilai'),f(1,'Label')]}]
};
export const menus={'Dashboard':[], 'Curriculum Vitae':['Data Pribadi','Data Akademik','Keahlian','Pengalaman','Prestasi & Sertifikasi'],'Portofolio':['Daftar Proyek'],'Pengaturan Website':['Tampilan','Statistik'],'Keamanan':[]};
