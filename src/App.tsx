/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { OneMapView } from './components/OneMapView';
import { PortalView } from './components/PortalView';
import { ProjectDevView } from './components/ProjectDevView';
import { ModuleDetailModal } from './components/ModuleDetailModal';
import { CanvasBackground } from './components/CanvasBackground';
import { LeftShowcase } from './components/LeftShowcase';
import { LoginForm } from './components/LoginForm';
import { TermsModal } from './components/TermsModal';
import { ForgotPasswordModal } from './components/ForgotPasswordModal';
import { CarbonValueView } from './components/CarbonValueView';
import { TradingSystemView } from './components/TradingSystemView';
import { CarbonFinanceView } from './components/CarbonFinanceView';
import { CarbonAssessmentView } from './components/CarbonAssessmentView';
import { CarbonIndustryView } from './components/CarbonIndustryView';
import { CarbonSettingsView } from './components/CarbonSettingsView';
import { PortalModule } from './data/portalModules';
import { AppViewKey, UserRole } from './types';
import { AppToast } from './components/AppToast';
import { appShellConfig, findAppViewRoute } from './data/appShellConfig';

export default function App() {
  // Default null so the user directly sees the new streamlined login screen
  const [currentUser, setCurrentUser] = useState<{
    username: string;
    role: UserRole;
    roleName: string;
    department: string;
  } | null>(null);

  // Current view mode, vocabulary shared via AppViewKey in the type layer
  const [currentView, setCurrentView] = useState<AppViewKey>(appShellConfig.defaultView);

  // Selected module for detail modal
  const [selectedModule, setSelectedModule] = useState<PortalModule | null>(null);

  // Modals for login screen
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isForgotOpen, setIsForgotOpen] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(true);

  // System toast notification
  const [notification, setNotification] = useState<string | null>(null);

  // Login layout mode: 'split' (left SVG telemetry + right login) vs 'single' (centered pure login card)
  const [loginLayoutMode, setLoginLayoutMode] = useState<'split' | 'single'>(appShellConfig.defaultLoginLayout);

  const triggerToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, appShellConfig.toastDurationMs);
  };

  // Navigate to a view and show its toast in one step, texts from shell config
  const navigateTo = (view: AppViewKey, toast: string) => {
    setCurrentView(view);
    triggerToast(toast);
  };

  const backToPortal = () => navigateTo(appShellConfig.portalView, appShellConfig.toasts.backToPortal);

  // If user is authenticated
  if (currentUser) {
    return (
      <div className="relative min-h-screen bg-[#040e09]">
        {/* System Toast Notification */}
        <AppToast message={notification} />

        {/* View 0: 林业碳汇金融服务系统 (Matching latest uploaded screenshot) */}
        {currentView === 'finance' && (
          <CarbonFinanceView
            username={currentUser.username}
            onBackToPortal={backToPortal}
          />
        )}

        {/* View 1: 林业碳汇价值核算系统 */}
        {currentView === 'value_calc' && (
          <CarbonValueView
            username={currentUser.username}
            onBackToPortal={backToPortal}
          />
        )}

        {/* View 2: 碳汇项目开发管理 */}
        {currentView === 'project_dev' && (
          <ProjectDevView
            username={currentUser.username}
            onBackToPortal={backToPortal}
            onNavigateToOneMap={() => navigateTo('onemap', appShellConfig.toasts.toOneMap)}
          />
        )}

        {/* View 3: 碳汇一张图 (GIS Remote Sensing View) */}
        {currentView === 'onemap' && (
          <OneMapView
            username={currentUser.username}
            onBackToPortal={backToPortal}
            onNavigateToProjectDev={() => navigateTo('project_dev', appShellConfig.toasts.toProjectDev)}
          />
        )}

        {/* View 3b: 林业碳汇产品交易系统 */}
        {currentView === 'trading' && (
          <TradingSystemView
            username={currentUser.username}
            onBackToPortal={backToPortal}
          />
        )}

        {/* View 3c: 林业碳汇评估系统 (Matching uploaded screenshot image_6c215636.png) */}
        {currentView === 'assessment' && (
          <CarbonAssessmentView
            username={currentUser.username}
            onBackToPortal={backToPortal}
            onNavigateToValueCalc={() => navigateTo('value_calc', appShellConfig.toasts.toValueCalc)}
          />
        )}

        {/* View 3d: 林业碳汇项目产业服务系统 (Matching uploaded screenshot image_b96e8a6b.png) */}
        {currentView === 'industry' && (
          <CarbonIndustryView
            username={currentUser.username}
            onBackToPortal={backToPortal}
          />
        )}

        {/* View 3e: 林业碳汇系统设置与菜单管理 (Matching uploaded screenshot image_5527912a.png) */}
        {currentView === 'settings' && (
          <CarbonSettingsView
            username={currentUser.username}
            onBackToPortal={backToPortal}
          />
        )}

        {/* View 4: 3D全息中枢大厅 (8-Module Portal View) */}
        {currentView === 'portal' && (
          <PortalView
            username={currentUser.username}
            onLogout={() => {
              setCurrentUser(null);
              triggerToast(appShellConfig.toasts.logout);
            }}
            onSelectModule={(module) => {
              const route = findAppViewRoute(module.id);
              if (route) {
                navigateTo(route.view, route.toast);
              } else {
                setSelectedModule(module);
              }
            }}
          />
        )}

        {/* Interactive Workspace Modal for Selected Subsystem Module */}
        <ModuleDetailModal
          module={selectedModule}
          onClose={() => setSelectedModule(null)}
        />
      </div>
    );
  }

  // Otherwise, render the simplified clean Account & Password Login Page
  return (
    <div className="min-h-screen bg-[#040e09] text-slate-100 flex flex-col justify-between relative overflow-hidden font-sans select-none">
      {/* Generative Interactive Canvas Background */}
      <CanvasBackground />

      {/* Toast Alert */}
      <AppToast message={notification} />

      {/* Top Bar */}
      <header className="relative z-20 flex items-center justify-between px-6 lg:px-12 py-4 border-b border-emerald-950/40 bg-slate-950/30 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <span className="text-base font-bold text-white tracking-tight">
            {appShellConfig.headerTitle}
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-xs text-slate-400">
            {appShellConfig.headerSubtitle}
          </span>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 flex-1 flex items-center justify-center py-10 px-4 sm:px-6 lg:px-12 max-w-6xl mx-auto w-full">
        {loginLayoutMode === 'split' ? (
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left Column: Focused Showcase (Zero images used, pure SVG & CSS) */}
            <div className="lg:col-span-7">
              <LeftShowcase />
            </div>

            {/* Right Column: Clean Username & Password Login Card */}
            <div className="lg:col-span-5 max-w-md w-full mx-auto">
              <LoginForm
                onLoginSuccess={(account) => {
                  setCurrentUser({
                    username: account.username,
                    role: account.role,
                    roleName: account.roleName,
                    department: account.department,
                  });
                  setCurrentView(appShellConfig.portalView);
                  triggerToast(appShellConfig.toasts.loginSuccess);
                }}
                onOpenForgotPassword={() => setIsForgotOpen(true)}
                onOpenTerms={() => setIsTermsOpen(true)}
                agreedTerms={agreedTerms}
                setAgreedTerms={setAgreedTerms}
              />
            </div>
          </div>
        ) : (
          <div className="max-w-md w-full mx-auto">
            <LoginForm
              onLoginSuccess={(account) => {
                setCurrentUser({
                  username: account.username,
                  role: account.role,
                  roleName: account.roleName,
                  department: account.department,
                });
                setCurrentView(appShellConfig.portalView);
                triggerToast(appShellConfig.toasts.loginSuccess);
              }}
              onOpenForgotPassword={() => setIsForgotOpen(true)}
              onOpenTerms={() => setIsTermsOpen(true)}
              agreedTerms={agreedTerms}
              setAgreedTerms={setAgreedTerms}
            />
          </div>
        )}
      </main>



      {/* Modals */}
      <TermsModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
        onAccept={() => {
          setAgreedTerms(true);
          triggerToast(appShellConfig.toasts.termsAccepted);
        }}
      />

      <ForgotPasswordModal
        isOpen={isForgotOpen}
        onClose={() => setIsForgotOpen(false)}
        onSuccess={() => {
          triggerToast(appShellConfig.toasts.passwordReset);
        }}
      />
    </div>
  );
}
