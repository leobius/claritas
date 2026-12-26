import type { Cloud } from './client'
import { CloudError } from './errors'

const off = () => Promise.reject(new CloudError('falha'))

export const CLOUD_OFF: Cloud = {
  session: { status: 'desligada', profile: null, email: null, isEmailConfirmed: false, deletion: null },
  account: {
    enterWithGoogle: off, enterWithPassword: off, createWithPassword: off, sendNewPassword: off, sendConfirmation: off, confirmEmail: off,
    saveProfile: off, leave: off, deleteAccount: off, refuseAge: () => undefined,
  },
  wall: {
    intentions: off, intention: off, publish: off, removeIntention: off, react: off, comments: off, comment: off, removeComment: off,
    report: off, block: off, blocks: off, unblock: off, reported: off, moderate: off,
  },
}
