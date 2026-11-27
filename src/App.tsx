
import { useState } from 'react'
import './App.css'

type MascotReaction =
  | 'idle'
  | 'email'
  | 'email-typing'
  | 'password'
  | 'password-typing'
  | 'peek'
  | 'innocent'

function App() {
  const [isRegistering, setIsRegistering] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [mascotReaction, setMascotReaction] = useState<MascotReaction>('idle')

  const handlePasswordToggle = () => {
    if (showPassword) {
      // Busted! Floaty quickly looks away.
      setMascotReaction('innocent')
    } else {
      // The password is visible... and Floaty is curious.
      setMascotReaction('peek')
    }

    setShowPassword(!showPassword)
  }

  return (
    <main className="floaty-app">
      <header className="floaty-header">
        <a className="floaty-brand" href="#">
          <span className="brand-cloud">☁</span>
          floaty
        </a>

        <span className="header-note">A little personality to your login screen.</span>
      </header>

      <div className="floaty-layout">
        <section className="welcome-panel">
          <div className="welcome-copy">
            <span className="eyebrow">A softer place to sign in</span>

            <h1>
              Welcome to
              <br />
              your little <span>cloud.</span>
            </h1>

            <p>
              Your everyday login, with a little more personality.
              Come on in.
            </p>
          </div>

          <div className="mascot-stage">
            <div className="cloud cloud-back" />
            <div className="cloud cloud-front" />

            <div className={`floaty-mascot mascot-reaction-${mascotReaction}`}>
              <div className="mascot-eyes">
                <span className="mascot-eye mascot-eye-left" />
                <span className="mascot-eye mascot-eye-right" />
              </div>

              <div className="mascot-mouth" />
              <div className="mascot-blush blush-left" />
              <div className="mascot-blush blush-right" />
            </div>

            <span className="sparkle sparkle-one">✦</span>
            <span className="sparkle sparkle-two">✧</span>
            <span className="sparkle sparkle-three">✦</span>

            <div className="floating-note note-one">
              {mascotReaction === 'peek'
                ? 'just a peek 👀'
                : mascotReaction === 'innocent'
                  ? 'who, me? ☁'
                  : 'hello!'}
            </div>

            <div className="floating-note note-two">
              {mascotReaction === 'password-typing'
                ? 'I see nothing...'
                : mascotReaction === 'password'
                  ? 'not looking! ♡'
                  : 'take it easy ♡'}
            </div>
          </div>

          <div className="welcome-footer">
            <span>Made with a little ☁ and a lot of love.</span>
          </div>
        </section>

        <section className="login-panel">
          <div className="login-card">
            <div className="login-heading">
              <span className="login-emoji">{isRegistering ? '🌱' : '☁️'}</span>

              <h2>{isRegistering ? 'Make yourself at home' : 'Hey, you!'}</h2>

              <p>
                {isRegistering
                  ? 'Create your little corner in the clouds.'
                  : 'It’s nice to have you back.'}
              </p>
            </div>

            <form
              className="login-form"
              onSubmit={(event) => event.preventDefault()}
            >
              {isRegistering && (
                <div className="form-field">
                  <label htmlFor="name">Your name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="What should we call you?"
                    autoComplete="name"
                  />
                </div>
              )}

              <div className="form-field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  onFocus={() => setMascotReaction('email')}
                  onChange={() => setMascotReaction('email-typing')}
                  onBlur={() => setMascotReaction('idle')}
                />
              </div>

              <div className="form-field">
                <label htmlFor="password">Password</label>

                <div className="password-wrapper">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    autoComplete={isRegistering ? 'new-password' : 'current-password'}
                    onFocus={() => setMascotReaction('password')}
                    onChange={() => setMascotReaction('password-typing')}
                    onBlur={() => {
                      if (!showPassword) {
                        setMascotReaction('idle')
                      }
                    }}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={handlePasswordToggle}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {!isRegistering && (
                <div className="form-options">
                  <label className="remember-me">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>

                  <a href="#forgot" className="forgot-link">
                    Forgot password?
                  </a>
                </div>
              )}

              <button type="submit" className="submit-button">
                {isRegistering ? 'Create account' : 'Let me in'} <span>→</span>
              </button>
            </form>

            <div className="signup-prompt">
              {isRegistering ? 'Already have an account?' : 'New around here?'}{' '}
              <button
                type="button"
                onClick={() => {
                  setIsRegistering(!isRegistering)
                  setShowPassword(false)
                  setMascotReaction('idle')
                }}
              >
                {isRegistering ? 'Sign in' : 'Create an account'}
              </button>
            </div>

            <div className="login-divider">
              <span>no rush, you're right on time</span>
            </div>
          </div>

          <div className="login-bottom-note">
            <span>☁</span> A tiny moment of calm in your day.
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
