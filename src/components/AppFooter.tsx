/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { domdom } from "../copy/coem";
import { openGiuChuanVanHoa } from "../lib/giuChuan";
import CoMascot from "../narrator/mascot/CoMascot";
import { ShieldCheck } from "lucide-react";

interface Props {
  currentCostumeName?: string;
  onOpenGiuChuan?: () => void;
}

export default function AppFooter({ currentCostumeName, onOpenGiuChuan }: Props) {
  const handleClick = () => {
    if (onOpenGiuChuan) {
      onOpenGiuChuan();
    } else {
      openGiuChuanVanHoa(currentCostumeName);
    }
  };

  return (
    <footer className="app-footer">
      <style>{css}</style>
      <div className="app-footer__card">
        <div className="app-footer__top-trim" aria-hidden="true" />

        <div className="app-footer__container">
          <div className="app-footer__mascot-stage" aria-hidden="true">
            <div className="app-footer__mascot-disc" />
            <CoMascot size={58} wave={true} animate={true} />
          </div>

          <div className="app-footer__body">
            <div className="app-footer__header-row">
              <span className="app-footer__brand">Cò Em — Việt Phục Remix</span>
              <button
                type="button"
                onClick={handleClick}
                className="app-footer__btn"
                title="Đọc nguyên tắc Giữ chuẩn văn hóa của Cò Em"
              >
                <ShieldCheck className="w-4 h-4 text-[var(--vang-chinh)] shrink-0" />
                <span>{domdom.giuChuanVanHoa.nutMoTrang}</span>
              </button>
            </div>

            <p className="app-footer__note">{domdom.giuChuanVanHoa.dongLuuTru}</p>
            <p className="app-footer__weather-credit">
              {domdom.thoiTiet.ghiCong}{" "}
              <a
                href="https://open-meteo.com/"
                target="_blank"
                rel="noreferrer"
                className="app-footer__link"
              >
                {domdom.thoiTiet.giayPhep}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

const css = `
.app-footer {
  position: relative;
  z-index: 10;
  width: 100%;
  padding: 20px 16px 28px;
  background: var(--nen-bright);
  border-top: 1px solid var(--vien-the);
  margin-top: auto;
}

.app-footer__card {
  position: relative;
  overflow: hidden;
  max-width: 960px;
  margin: 0 auto;
  padding: 16px 20px;
  border-radius: 20px;
  background: var(--nen-the);
  border: 1px solid var(--vien-the);
  box-shadow: var(--shadow-the);
}

.app-footer__top-trim {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--xanh-chinh), var(--vang-sang), var(--dat-nung));
}

.app-footer__container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.app-footer__mascot-stage {
  position: relative;
  width: 68px;
  height: 68px;
  border-radius: 18px;
  background: linear-gradient(145deg, var(--xanh-nhe), var(--vang-nhe));
  border: 1px solid var(--vien-the);
  box-shadow: 0 8px 18px -6px rgba(4, 120, 87, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.app-footer__mascot-disc {
  position: absolute;
  bottom: 6px;
  width: 44px;
  height: 10px;
  border-radius: 999px;
  background: radial-gradient(ellipse at center, rgba(4, 120, 87, 0.28), transparent 70%);
}

.app-footer__body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.app-footer__header-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.app-footer__brand {
  font-family: var(--font-tieu-de, serif);
  font-size: 15px;
  font-weight: 700;
  color: var(--vang-chinh);
}

.app-footer__btn {
  min-height: 36px;
  padding: 6px 14px;
  background: var(--nen-the-phu);
  border: 1px solid var(--vien-the);
  color: var(--nen-toi);
  border-radius: 12px;
  font-family: var(--font-than);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: transform var(--nhip-cham) ease, border-color var(--nhip-cham) ease, color var(--nhip-cham) ease;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  box-shadow: 0 3px 0 0 var(--vien-the);
}

.app-footer__btn:hover {
  border-color: var(--vang-chinh);
  color: var(--vang-chinh);
  transform: translateY(-1px);
}

.app-footer__note,
.app-footer__weather-credit {
  margin: 0;
  font-size: 12px;
  color: var(--tro-tram);
  line-height: 1.45;
}

.app-footer__link {
  color: var(--xanh-chinh);
  text-decoration: underline;
  font-weight: 500;
}

@media (max-width: 640px) {
  .app-footer {
    padding: 16px 12px 24px;
  }
  .app-footer__card {
    padding: 14px;
  }
  .app-footer__container {
    flex-direction: column;
    text-align: center;
  }
  .app-footer__header-row {
    justify-content: center;
  }
  .app-footer__btn {
    width: 100%;
    justify-content: center;
  }
}
`;
