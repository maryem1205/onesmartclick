import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { SupportComponent } from './support/support.component';
import { PaiementComponent } from './paiement/paiement.component';
import { Home } from './home/home';
import { Facebook } from './facebook/facebook';
import { Instagram } from './instagram/instagram';
import { Twitter } from './twitter/twitter';
import { Youtube } from './youtube/youtube';
import { AccueilComponent } from './accueil/accueil.component';

import { AproposComponent } from './apropos/apropos.component';
import { BlogComponent } from './blog/blog.component';
import { DocumentationComponent } from './documentation/documentation.component';
import { ContactComponent } from './contact/contact.component';
import { FaqComponent } from './faq/faq.component';
import { StatutComponent } from './statut/statut.component';
import { OnboardingComponent } from './onboarding/onboarding.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AuthGuard } from './guards/auth.guard';
import { PlanningComponent } from './planning/planning.component';
import { StatisticsComponent } from './statistics/statistics.component';
import { SettingsComponent } from './settings/settings.component';
import { ProfileComponent } from './settings/profile.component';
import { PreferencesComponent } from './settings/preferences.component';
import { SettingsMainComponent } from './settings/settings-main.component';
import { HelpComponent } from './help/help.component';
import { TermsComponent } from './terms/terms.component';
import { PrivacyPolicyComponent } from './privacy/privacy-policy.component';
import { Rewards } from './rewards/rewards';
import { CreateContent } from './create-content/create-content';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { FeatureDetailComponent } from './feature-detail/feature-detail.component';
import { SocialCallbackComponent } from './social-callback/social-callback.component';
import { AdminComponent } from './admin/admin.component';
import { AdminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'admin', component: AdminComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'accueil', redirectTo: '', pathMatch: 'full' },

  { path: 'apropos', component: AproposComponent },
  { path: 'login', component: LoginComponent, data: { animation: 'login' } },
  { path: 'signup', component: SignupComponent, data: { animation: 'signup' } },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'reset-password', component: ResetPasswordComponent },
  { path: 'support', component: SupportComponent, canActivate: [AuthGuard] },
  { path: 'paiement', component: PaiementComponent, canActivate: [AuthGuard] },
  { path: 'onboarding', component: OnboardingComponent, canActivate: [AuthGuard] },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'planning', component: PlanningComponent, canActivate: [AuthGuard] },
  { path: 'statistics', component: StatisticsComponent, canActivate: [AuthGuard] },
  { path: 'rewards', component: Rewards, canActivate: [AuthGuard] },
  { path: 'feature/:id', component: FeatureDetailComponent, canActivate: [AuthGuard] },
  { path: 'create-content', component: CreateContent, canActivate: [AuthGuard] },
  { path: 'settings', component: SettingsMainComponent, canActivate: [AuthGuard] },
  { path: 'settings/profile', component: ProfileComponent, canActivate: [AuthGuard] },
  { path: 'settings/preferences', component: PreferencesComponent, canActivate: [AuthGuard] },
  { path: 'facebook', component: Facebook },
  { path: 'instagram', component: Instagram },
  { path: 'twitter', component: Twitter },
  { path: 'youtube', component: Youtube },
  { path: 'social-callback', component: SocialCallbackComponent, canActivate: [AuthGuard] },
  // Pages de contenu
  { path: 'blog', component: BlogComponent },
  { path: 'documentation', component: DocumentationComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'faq', component: FaqComponent },
  { path: 'statut', component: StatutComponent },
  { path: 'help', component: HelpComponent },
  { path: 'terms', component: TermsComponent },
  { path: 'privacy-policy', component: PrivacyPolicyComponent }
];
