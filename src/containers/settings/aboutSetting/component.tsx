import { useTranslation } from "react-i18next";
import { Trans } from "react-i18next";
import toast from "react-hot-toast";
import packageJson from "../../../../package.json";

import {
  getWebAppUrl,
  getWebsiteLang,
  getWebsiteUrl,
  openExternalUrl,
} from "../../../utils/common";
import copyTextToClipboard from "copy-text-to-clipboard";
import { isElectron } from "react-device-detect";

declare var window: any;

const AboutSetting = () => {
  const { t } = useTranslation();

  return (
    <>
      <div className="setting-dialog-new-title">
        <Trans>Current version</Trans>
        <div style={{ display: "flex", alignItems: "center" }}>
          <span>{packageJson.version}</span>
        </div>
      </div>
      <div className="setting-dialog-new-title">
        <Trans>Changelog</Trans>

        <span
          className="change-location-button"
          onClick={() => {
            openExternalUrl(getWebsiteUrl() + getWebsiteLang() + "/changelog");
          }}
        >
          <Trans>Visit</Trans>
        </span>
      </div>
      {isElectron && (
        <div className="setting-dialog-new-title">
          <Trans>Get debug logs</Trans>
          <span
            className="change-location-button"
            onClick={async () => {
              const ipcRenderer = window.electronAPI;
              ipcRenderer.invoke("get-debug-logs", "ping");
            }}
          >
            <Trans>Locate</Trans>
          </span>
        </div>
      )}

      {isElectron && (
        <div className="setting-dialog-new-title">
          <Trans>Open console</Trans>
          <span
            className="change-location-button"
            onClick={async () => {
              window.electronAPI.invoke("open-console", "ping");
            }}
          >
            <Trans>View</Trans>
          </span>
        </div>
      )}
      <div className="setting-dialog-new-title">
        <Trans>Document</Trans>

        <span
          className="change-location-button"
          onClick={async () => {
            openExternalUrl(getWebsiteUrl() + getWebsiteLang() + "/document");
          }}
        >
          <Trans>Visit</Trans>
        </span>
      </div>
      <div className="setting-dialog-new-title">
        <Trans>FAQ</Trans>

        <span
          className="change-location-button"
          onClick={async () => {
            openExternalUrl(getWebsiteUrl() + getWebsiteLang() + "/faq");
          }}
        >
          <Trans>Visit</Trans>
        </span>
      </div>
      <div className="setting-dialog-new-title">
        <Trans>Support</Trans>

        <span
          className="change-location-button"
          onClick={async () => {
            openExternalUrl(getWebsiteUrl() + getWebsiteLang() + "/support");
          }}
        >
          <Trans>Visit</Trans>
        </span>
      </div>
      <div className="setting-dialog-new-title">
        <Trans>Shortcuts</Trans>

        <span
          className="change-location-button"
          onClick={async () => {
            openExternalUrl(
              getWebsiteUrl() + getWebsiteLang() + "/use-shortcut"
            );
          }}
        >
          <Trans>Visit</Trans>
        </span>
      </div>
      <div className="setting-dialog-new-title">
        <Trans>Web version</Trans>

        <span
          className="change-location-button"
          onClick={() => {
            openExternalUrl(getWebAppUrl());
          }}
        >
          <Trans>Visit</Trans>
        </span>
      </div>
      <div className="setting-dialog-new-title">
        <Trans>Our website</Trans>

        <span
          className="change-location-button"
          onClick={() => {
            openExternalUrl(getWebsiteUrl());
          }}
        >
          <Trans>Visit</Trans>
        </span>
      </div>
      <div className="setting-dialog-new-title">
        <Trans>Send email</Trans>

        <span
          className="change-location-button"
          onClick={() => {
            copyTextToClipboard("feedback@koodoreader.com");
            toast.success(t("Email copied to clipboard"));
          }}
        >
          <Trans>Copy</Trans>
        </span>
      </div>
      <div className="setting-dialog-new-title">
        <Trans>Translation</Trans>

        <span
          className="change-location-button"
          onClick={() => {
            openExternalUrl(
              "https://github.com/koodo-reader/koodo-reader#translation"
            );
          }}
        >
          <Trans>Visit</Trans>
        </span>
      </div>
      <div className="setting-dialog-new-title">
        <Trans>GitHub repository</Trans>

        <span
          className="change-location-button"
          onClick={() => {
            openExternalUrl("https://github.com/koodo-reader/koodo-reader");
          }}
        >
          <Trans>Visit</Trans>
        </span>
      </div>
    </>
  );
};

export default AboutSetting;
