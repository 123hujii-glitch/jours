
// JOURS - Admin Login

const loginForm = document.getElementById('login-form');
const uploadSection = document.getElementById('upload-section');
const message = document.getElementById('message');
const logoutButton = document.getElementById('logout-button');

// ログイン状態を確認
async function checkLogin() {
  const { data } = await supabaseClient.auth.getSession();

  if (data.session) {
    loginForm.hidden = true;
    uploadSection.hidden = false;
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
  uploadSection.hidden = false;
});

// ログアウト処理
logoutButton.addEventListener('click', async () => {
  await supabaseClient.auth.signOut();

  loginForm.hidden = false;
  uploadSection.hidden = true;
  message.textContent = 'ログアウトしました。';
});

checkLogin();
