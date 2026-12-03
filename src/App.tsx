import { useState } from 'react'
import PhoneFrame from './components/PhoneFrame'
import Sidebar from './components/Sidebar'
import MobileStepSelect from './components/MobileStepSelect'
import { DEFAULT_DATA, type AppData, type Screen } from './types'
import OnbWelcome from './screens/OnbWelcome'
import OnbLimit from './screens/OnbLimit'
import OnbPlan from './screens/OnbPlan'
import OnbFriends from './screens/OnbFriends'
import Home from './screens/Home'
import WindDown from './screens/WindDown'
import Shuffle from './screens/Shuffle'
import LimitReached from './screens/LimitReached'
import AskExtraTime from './screens/AskExtraTime'
import NextMorning from './screens/NextMorning'
import Leaderboard from './screens/Leaderboard'

const TIME_BY_SCREEN: Partial<Record<Screen, string>> = {
  home: '11:42 PM',
  winddown: '11:42 PM',
  limit: '12:08 AM',
  extra: '12:08 AM',
  morning: '7:40 AM',
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('onb-welcome')
  const [data, setData] = useState<AppData>(DEFAULT_DATA)
  const [openedApp, setOpenedApp] = useState('TikTok')

  const patch = (p: Partial<AppData>) => setData((d) => ({ ...d, ...p }))
  const reset = () => {
    setData(DEFAULT_DATA)
    setOpenedApp('TikTok')
    setScreen('onb-welcome')
  }

  const applyPointsLoss = () => patch({ pointsBank: Math.max(0, data.pointsBank - 10) })
  const time = TIME_BY_SCREEN[screen] ?? ''

  let body: React.ReactNode
  switch (screen) {
    case 'onb-welcome':
      body = <OnbWelcome data={data} patch={patch} next={() => setScreen('onb-limit')} />
      break
    case 'onb-limit':
      body = <OnbLimit data={data} patch={patch} next={() => setScreen('onb-plan')} />
      break
    case 'onb-plan':
      body = <OnbPlan data={data} patch={patch} next={() => setScreen('onb-friends')} />
      break
    case 'onb-friends':
      body = <OnbFriends data={data} next={() => setScreen('home')} />
      break
    case 'home':
      body = (
        <Home
          data={data}
          time={time}
          onOpenApp={(app) => {
            if (app === 'TikTok' || app === 'Instagram') {
              setOpenedApp(app)
              setScreen('winddown')
            }
          }}
        />
      )
      break
    case 'winddown':
      body = (
        <WindDown
          data={data}
          patch={patch}
          appName={openedApp}
          time={time}
          onStart={() => setScreen('shuffle')}
          onOpenAnyway={() => setScreen('limit')}
        />
      )
      break
    case 'shuffle':
      body = (
        <Shuffle
          minutesLeftTonight={data.limitMinutes}
          onFinish={() => setScreen('morning')}
        />
      )
      break
    case 'limit':
      body = (
        <LimitReached
          data={data}
          onStartShuffle={() => setScreen('shuffle')}
          onStayUp={() => setScreen('extra')}
          onOpenDMs={() => {}}
        />
      )
      break
    case 'extra':
      body = (
        <AskExtraTime
          data={data}
          onKeepPlan={() => setScreen('shuffle')}
          onRequestExtra={() => {
            applyPointsLoss()
            setScreen('home')
          }}
        />
      )
      break
    case 'morning':
      body = <NextMorning data={data} onSeeLeaderboard={() => setScreen('leaderboard')} />
      break
    case 'leaderboard':
      body = (
        <Leaderboard
          data={data}
          onStartAnotherNight={() => setScreen('home')}
        />
      )
      break
  }

  return (
    <div className="min-h-screen bg-[#05070d] px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 md:flex-row md:items-start md:justify-center md:gap-10">
        <div className="w-full max-w-[340px] md:hidden">
          <MobileStepSelect current={screen} onJump={setScreen} onReset={reset} />
        </div>
        <PhoneFrame>{body}</PhoneFrame>
        <div className="hidden md:block">
          <Sidebar current={screen} onJump={setScreen} onReset={reset} />
        </div>
      </div>
    </div>
  )
}
