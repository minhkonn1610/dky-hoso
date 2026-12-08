import { waitForSelector } from '../utils/helpers'

export const startWorkflow = async () => {
  // 1. Click tim kiem nang cao
  //   await waitForSelector('', 1000)
  //     .then((item) => item.click())
  //     .catch((e) => {})
  document.querySelector<HTMLAnchorElement>('.advanced-search-toggle')?.click()

  // 2. Chon chung thuc
  const arrow = document.querySelector(
    '#dnn_ctr637_DanhSachHoSoThuLePhiForm_ucnThongTinTimKiem_cboLinhVuc_Arrow',
  )

  if (arrow) {
    ;['mousedown', 'mouseup', 'click'].forEach((evt) => {
      arrow.dispatchEvent(new MouseEvent(evt, { bubbles: true, cancelable: true, view: window }))
    })
  }

  const dropdown = document.querySelector<HTMLElement>(
    '#dnn_ctr637_DanhSachHoSoThuLePhiForm_ucnThongTinTimKiem_cboLinhVuc_DropDown',
  )

  const items = dropdown ? [...dropdown.querySelectorAll<HTMLElement>('li.rcbItem, li')] : []

  const target = items.find((el) => {
    const text = (el.innerText || el.textContent || '').trim().toLowerCase()
    return text === 'chứng thực' || text.includes('chứng thực')
  })

  if (target) {
    target.scrollIntoView({ block: 'nearest' })
      ;['mousedown', 'mouseup', 'click'].forEach((evt) => {
        target.dispatchEvent(new MouseEvent(evt, { bubbles: true, cancelable: true, view: window }))
      })
  }

  // 3. Chon chua thanh toan
  const arrow1 = document.querySelector(
    '#dnn_ctr637_DanhSachHoSoThuLePhiForm_ucnThongTinTimKiem_cboTinhTrangThanhToan_Arrow',
  )

  if (arrow1) {
    ;['mousedown', 'mouseup', 'click'].forEach((evt) => {
      arrow1.dispatchEvent(new MouseEvent(evt, { bubbles: true, cancelable: true, view: window }))
    })
  }

  const dropdown1 = document.querySelector<HTMLElement>(
    '#dnn_ctr637_DanhSachHoSoThuLePhiForm_ucnThongTinTimKiem_cboTinhTrangThanhToan_DropDown',
  )

  const items1 = dropdown1 ? [...dropdown1.querySelectorAll<HTMLElement>('li.rcbItem, li')] : []
  console.log(items)

  const target1 = items1.find((el) => {
    const text = (el.innerText || el.textContent || '').trim().toLowerCase()
    return text === 'chưa thanh toán' || text.includes('chưa thanh toán')
  })

  if (target1) {
    target1.scrollIntoView({ block: 'nearest' })
      ;['mousedown', 'mouseup', 'click'].forEach((evt) => {
        target1.dispatchEvent(new MouseEvent(evt, { bubbles: true, cancelable: true, view: window }))
      })
  }

  // 4. Nhan tim kiem
  document.querySelector<HTMLElement>('#dnn_ctr637_DanhSachHoSoThuLePhiForm_btnTim')?.click()

  // 5. Doc danh sach va chon ho so
  document.querySelector<HTMLElement>('#dnn_ctr637_DanhSachHoSoThuLePhiForm_grdDanhSachHoSo_ctl00__0 > td:nth-child(3) > div > span > h7')?.click()
  // 6. Mo ho so, chon thanh toan QG
  document.querySelector<HTMLButtonElement>('[id^="lephiid-"] > button')?.click()
  document.querySelector<HTMLInputElement>('#dnn_ctr637_ThuLePhiHoSoForm_grd_ThongTinTT_ctl00_ctl04_btnThanhToanQGV2')?.click()
  // 7. Chon QR va Techcombank
  const normalizeText = (value: string) =>
    value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim().toLowerCase()
  const qrOption = Array.from(document.querySelectorAll<HTMLButtonElement>('button')).find((button) =>
    button.getClientRects().length > 0 &&
    normalizeText(button.innerText || button.textContent || '').includes('thanh toan bang ma qr'),
  )
  if (!qrOption) throw new Error('QR payment option not found.')
  qrOption.click()

  const techcombankLogo = Array.from(document.querySelectorAll<HTMLImageElement>('img')).find((image) =>
    image.getClientRects().length > 0 &&
    (image.src.toLowerCase().includes('techcombank.png') || normalizeText(image.alt).includes('nh ky thuong')),
  )
  const techcombankButton = techcombankLogo?.closest('button')
  if (!techcombankButton) throw new Error('Techcombank option not found.')
  techcombankButton.click()

  const continueButton = Array.from(document.querySelectorAll<HTMLButtonElement>('button')).find((button) =>
    button.getClientRects().length > 0 &&
    normalizeText(button.innerText || button.textContent || '').includes('tiep tuc thanh toan'),
  )
  if (!continueButton) throw new Error('Continue payment button not found.')
  continueButton.click()

  //9: 3_chấm + phát hành biên lai   
  await waitForSelector('[id^="lephiid-"] > button', 100000)
    .then((item) => item.click())
    .catch((e) => { })

  document.querySelector<HTMLElement>('#dnn_ctr637_ThuLePhiHoSoForm_grd_ThongTinTT_ctl00_ctl04_btnPhatHanhView')?.click()
  //10: tim kiem va chon don vi
  document.querySelector<HTMLElement>('#custom-confirm-overlay > div > div:nth-child(2) > table > tbody > tr:nth-child(5) > td:nth-child(2) > div.custom-select-container > div.custom-select-header')?.click()

  document.querySelector<HTMLElement>('#Body > div.custom-select-dropdown > div.custom-select-options > div:nth-child(2)')?.click()
  document.querySelector<HTMLButtonElement>('#custom-confirm-overlay > div > div:nth-child(3) > button:nth-child(2)')
    ?.click()

  document.querySelector<HTMLElement>('#dnn_ctr637_ThuLePhiHoSoForm_btnTroVe')?.click()




}


