import { ROUTERS } from '@/router/paths'
import HomeView from '@/views/Home/HomeView.vue'
import SignInView from '@/views/SignIn/SignInView.vue'
import SignUpView from '@/views/SignUp/SignUpView2.vue'
import ApplyHistoryView from '@/views/ApplyHistory/ApplyHistoryView.vue'
import ApplyHistoryDetailView from '@/views/ApplyHistory/ApplyHistoryDetailView.vue'
import ApplyTciView from '@/views/Apply/ApplyInsuranceView.vue'
import PrivacyView from '@/views/Privacy/PrivacyView.vue'
import TermsView from '@/views/Terms/TermsView.vue'
import TciDetailView from '@/views/ApplyHistory/TciDetailView.vue'
import InviteView from '@/views/Invite/InviteView.vue'
import SelfCheckView from '@/views/SelfCheck/DetailView.vue'
import SignUpStepView from '@/views/SignUp/SignUpStepView.vue'
import { AuthState, useAuth } from '@/stores/Auth'
// const { fetchUser } = useAuth()

import { createRouter, createWebHistory } from 'vue-router'
import FindIdView from '@/views/FindId/FindIdView.vue'
import FindPasswordView from '@/views/FindPassword/FindPasswordView.vue'
import ResetPasswordView from '@/views/ResetPassword/ResetPasswordView.vue'
import WelcomeView from '@/views/Welcome/WelcomeView.vue'
import CloseView from '@/views/Close/CloseView.vue'
import CompleteView from '@/views/Complete/CompleteView.vue'
import MobileCompleteView from '@/views/Complete/MobileCompleteView.vue'
import AuthSuccessView from '@/views/Auth/SuccessView.vue'
import AuthFailView from '@/views/Auth/FailView.vue'

const routes = [
  {
    path: ROUTERS.FINDID,
    name: 'findid',
    component: FindIdView,
    meta: {
    }
  },
  {
    path: ROUTERS.RESETPASSWORD,
    name: 'resetPassword',
    component: ResetPasswordView,
    meta: {
    }
  },
  {
    path: ROUTERS.FINDPASSWORD,
    name: 'findPassword',
    component: FindPasswordView,
    meta: {
    }
  },
  {
    path: ROUTERS.SIGNUP_FORM,
    name: 'signup_form',
    component: SignUpView,
    meta: {
    }
  },
  {
    path: ROUTERS.SIGNUP,
    name: 'signup',
    component: SignUpStepView,
    meta: {
    }
  },
  {
    path: ROUTERS.WELCOME,
    name: 'welcome',
    component: WelcomeView,
    meta: {
    }
  },
  {
    path: '/payment/close',
    name: 'close',
    component: CloseView,
  },
  {
    path: '/payment/complete',
    name: 'complete',
    component: CompleteView,
  },
  {
    path: '/payment/mcomplete',
    name: 'mcomplete',
    component: MobileCompleteView,
  },
  {
    path: ROUTERS.AUTH_SUCCESS,
    name: 'auth-success',
    component: AuthSuccessView,
    meta: {
    }
  },
  {
    path: ROUTERS.AUTH_FAILURE,
    name: 'auth-fail',
    component: AuthFailView,
    meta: {
    }
  },

  {
    path: ROUTERS.HOME,
    beforeEnter: () => {
      // const authStore = useAuth()
      // if (authStore.authState !== AuthState.AUTHENTICATED) {
      //   return { path: ROUTERS.SIGNIN }
      // }
    },
    children: [
      {
        path: ROUTERS.SIGNIN,
        name: 'signin',
        component: SignInView,
        meta: {
        }
      },
      {
        path: ROUTERS.TERMS,
        name: 'terms',
        component: TermsView,
        meta: {
        }
      },
      {
        path: ROUTERS.PRIVACY,
        name: 'privacy',
        component: PrivacyView,
        meta: {
        }
      },
      {
        path: ROUTERS.HOME,
        name: 'home',
        component: HomeView,
        meta: {
        }
      },
      {
        path: ROUTERS.APPLY_TCI,
        name: 'apply-tci',
        component: ApplyTciView,
        meta: {
        }
      },
      {
        path: ROUTERS.TCI_DETAIL,
        name: 'tci-detail',
        component: TciDetailView,
        meta: {
        }
      },
      {
        path: ROUTERS.APPLY_HISTORY,
        name: 'apply-history',
        component: ApplyHistoryView,
        meta: {
        }
      },
      {
        path: ROUTERS.APPLY_DETAIL,
        name: 'apply-detail',
        component: ApplyHistoryDetailView,
        meta: {
        }
      },
      {
        path: ROUTERS.INVITE_INSTITUTION,
        name: 'invite-institution',
        component: InviteView,
        meta: {
        }
      },
      {
        path: ROUTERS.SELF_CHECK,
        name: 'self-check',
        component: SelfCheckView,
        meta: {
        }
      },
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { left: 0, top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  document.title = `${to.meta.title}`
  next()
})

export default router
