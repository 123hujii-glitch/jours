
// JOURS - Admin Login

const loginForm = document.getElementById('login-form');
const uploadSection = document.getElementById('upload-section');
const message = document.getElementById('message');
const logoutButton = document.getElementById('logout-button');
const forgotPasswordButton = document.getElementById('forgot-password-button');
const pageTitle = document.getElementById('page-title');
const uploadForm = document.getElementById('upload-form');

// ログイン状態を確認
async function checkLogin() {
  const { data } = await supabaseClient.auth.getSession();

  if (data.session) {
    loginForm.hidden = true;
    forgotPasswordButton.hidden = true;
    uploadSection.hidden = false;
    pageTitle.textContent = 'ADMIN PAGE';
  }
}

// ログイン処理
loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  message.textContent = 'ログイン中...';

  const { error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    message.textContent = 'ログインできませんでした。入力内容を確認してください。';
    return;
  }

  message.textContent = 'ログインしました。';
  loginForm.hidden = true;
  forgotPasswordButton.hidden = true;
  uploadSection.hidden = false;
  pageTitle.textContent = 'ADMIN PAGE';
  });

// パスワード再設定メールの送信
forgotPasswordButton.addEventListener('click', async () => {
  const email = document.getElementById('email').value.trim();

  if (!email) {
    message.textContent = '先にメールアドレスを入力してください。';
    return;
  }

  message.textContent = '再設定メールを送信中...';

  const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
    redirectTo: 'https://123hujii-glitch.github.io/jours/reset-password.html'
  });

  if (error) {
    message.textContent = 'メールを送信できませんでした: ' + error.message;
    return;
  }

  message.textContent = '再設定メールを送信しました。メールを確認してください。';
});

// ログアウト処理
logoutButton.addEventListener('click', async () => {
  await supabaseClient.auth.signOut();

  loginForm.hidden = false;
  forgotPasswordButton.hidden = false;
  uploadSection.hidden = true;
  pageTitle.textContent = 'LOGIN';
  message.textContent = 'ログアウトしました。';
});

checkLogin();

// 写真アップロード処理
uploadForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const photoFile = document.getElementById('photo').files[0];
  const photoDate = document.getElementById('photo-date').value;
  const caption = document.getElementById('caption').value;

  if (!photoFile || !photoDate) {
    message.textContent = '写真と日付を入力してください。';
    return;
  }

  message.textContent = 'アップロード中...';

  const safeName = photoFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filePath = `${Date.now()}-${safeName}`;

  // Supabase Storageに写真を保存
  const { data: uploadData, error: uploadError } = await supabaseClient
    .storage
    .from('jours-photos')
    .upload(filePath, photoFile);

  if (uploadError) {
    message.textContent = '写真のアップロードに失敗しました: ' + uploadError.message;
    return;
  }

  // 公開URLを取得
  const { data: urlData } = supabaseClient
    .storage
    .from('jours-photos')
    .getPublicUrl(uploadData.path);

  // 写真情報をデータベースに保存
  const { error: insertError } = await supabaseClient
    .from('photos')
    .insert({
      image_url: urlData.publicUrl,
      photo_date: photoDate,
      caption: caption
    });

  if (insertError) {
    message.textContent = '写真情報の保存に失敗しました: ' + insertError.message;
    return;
  }

  message.textContent = '写真をアップロードしました！';
  uploadForm.reset();
});
