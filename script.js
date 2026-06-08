
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getFirestore,collection,addDoc,getDocs,updateDoc,deleteDoc,doc,query,where } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const firebaseConfig={
apiKey:'AIzaSyASV-JqE8ou5_r51Bfc_BwFek623_M55tg',
authDomain:'wonderful-7a953.firebaseapp.com',
projectId:'wonderful-7a953',
storageBucket:'wonderful-7a953.firebasestorage.app',
messagingSenderId:'241356881290',
appId:'1:241356881290:web:0d4af1e3c38902da235c73'
};

const app=initializeApp(firebaseConfig);
const db=getFirestore(app);
let currentPostId=null;

window.savePost=()=>{
const f=image.files[0];
const r=new FileReader();
r.onload=async()=>{
await addDoc(collection(db,'posts'),{
title:title.value,
category:category.value,
region:region.value,
description:description.value,
imageBase64:r.result,
status:'미회수'
});
loadPosts();
}
r.readAsDataURL(f);
}

window.editPost=async(id,p)=>{
const title=prompt('제목',p.title);
const description=prompt('설명',p.description);
const category=prompt('카테고리',p.category);
const region=prompt('지역',p.region);

await updateDoc(doc(db,'posts',id),{
title,description,category,region
});
loadPosts();
}

window.deletePost=async(id)=>{
await deleteDoc(doc(db,'posts',id));
loadPosts();
}

window.openChat=async(postId)=>{
currentPostId=postId;
chatModal.style.display='block';
loadMessages();
}

window.sendMessage=async()=>{
await addDoc(collection(db,'chats'),{
postId:currentPostId,
user:chatUser.value,
message:chatInput.value,
createdAt:Date.now()
});
chatInput.value='';
loadMessages();
}

async function loadMessages(){
const q=query(collection(db,'chats'),where('postId','==',currentPostId));
const snap=await getDocs(q);
messages.innerHTML='';
snap.forEach(d=>{
const m=d.data();
messages.innerHTML+=`<p><b>${m.user}</b>: ${m.message}</p>`;
});
}

async function loadPosts(){
posts.innerHTML='';
const snap=await getDocs(collection(db,'posts'));
snap.forEach(d=>{
const p=d.data();
posts.innerHTML+=`
<div class="card">
<img src="${p.imageBase64}">
<h3>${p.title}</h3>
<p>${p.description}</p>
<p>${p.region} | ${p.category}</p>
<button onclick='openChat("${d.id}")'>채팅</button>
<button onclick='editPost("${d.id}",${JSON.stringify(p).replace(/"/g,"&quot;")})'>수정</button>
<button onclick='deletePost("${d.id}")'>삭제</button>
</div>`;
});
}
loadPosts();
