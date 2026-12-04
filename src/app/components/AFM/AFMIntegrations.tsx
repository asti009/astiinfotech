"use client";

import React from "react";
import { Icon } from "@iconify/react";

const integrations = [
  { name: "SAP", icon: "mdi:alpha-s-box", category: "ERP" },
  { name: "Oracle", icon: "mdi:database", category: "ERP" },
  { name: "Workday", icon: "mdi:account-group", category: "HR" },
  { name: "Microsoft 365", icon: "mdi:microsoft", category: "Productivity" },
  { name: "Google Workspace", icon: "mdi:google", category: "Productivity" },
  { name: "Slack", icon: "mdi:slack", category: "Communication" },
  { name: "Teams", icon: "mdi:microsoft-teams", category: "Communication" },
  { name: "Zoom", icon: "mdi:video", category: "Communication" },
  { name: "Salesforce", icon: "mdi:cloud", category: "CRM" },
  { name: "ServiceNow", icon: "mdi:cog", category: "ITSM" },
  { name: "Jira", icon: "mdi:jira", category: "Project" },
  { name: "Azure AD", icon: "mdi:microsoft-azure", category: "Identity" },
];

const AFMIntegrations = () => {
  return (
    <section className="bg-[#fafafa] py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-md px-4 py-2 mb-6">
              <Icon icon="mdi:connection" className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-gray-600">Integrations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Connects With Your <span className="text-primary">Existing Stack</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              AFM integrates seamlessly with your enterprise systems — from HR and payroll to communication and identity management.
            </p>

            <div className="space-y-4">
              {[
                { label: "HR & Payroll Systems", desc: "Automatic employee sync, leave integration" },
                { label: "Identity Providers", desc: "SSO with Azure AD, Okta, Google" },
                { label: "Communication Tools", desc: "Notifications via Slack, Teams, Email" },
                { label: "ERP Systems", desc: "Cost center mapping, budget tracking" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon icon="mdi:check" className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{item.label}</div>
                    <div className="text-sm text-gray-500">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Integration Grid */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-blue-500/10 rounded-3xl blur-3xl"></div>
            
            <div className="relative bg-white rounded-md shadow border border-gray-100 p-8">
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                {integrations.map((integration, index) => (
                  <div key={index} className="group relative bg-gray-50 rounded-2xl p-4 hover:bg-white hover:shadow-lg transition-all duration-300 cursor-pointer">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-12 h-12 rounded-xl bg-white group-hover:bg-gray-50 flex items-center justify-center mb-2 shadow-sm transition-colors">
                        <Icon icon={integration.icon} className="w-6 h-6 text-gray-600 group-hover:text-primary transition-colors" />
                      </div>
                      <span className="text-xs font-medium text-gray-700 group-hover:text-gray-900">{integration.name}</span>
                      <span className="text-[10px] text-gray-400">{integration.category}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Center Hub */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-sm">AFM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AFMIntegrations;
