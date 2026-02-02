<script setup>
import { getCheckoutInfoAPI, createOrderAPI } from '@/api/checkout'
import { ref,onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { regionData } from 'element-china-area-data'
import { addAddressAPI, deleteAddressAPI, editAddressAPI } from '@/api/address'
import { ElMessage } from 'element-plus'



const cartStore = useCartStore()
const router = useRouter()
const checkInfo = ref({})  // 订单对象
const curAddress = ref({})  // 地址对象
// 获取地址信息
const getCheckout = async() => {
  const res = await getCheckoutInfoAPI()
  checkInfo.value = res.result
  curAddress.value = res.result.userAddresses.find((item) => item.isDefault === 0)
}
const getFullAddress = (item) => {
  const province = regionData.find(p => p.value === item.provinceCode)
  if (!province) return item.address || ''

  const city = province.children?.find(c => c.value === item.cityCode)
  const county = city?.children?.find(a => a.value === item.countyCode)

  return (
    (province?.label || '') +
    (city?.label || '') +
    (county?.label || '') +
    (item.address || '')
  )
}

onMounted(() => getCheckout())
const showDialog = ref(false)
const addFlag = ref(false)
const changeAddress = ref({})
const switchAddress = (item) => {
  changeAddress.value = item
}
const confirm = () => {
  curAddress.value = changeAddress.value
  showDialog.value = false
  getCheckout()
}
const orderId = ref(0)
const createOrderId = async() => {
  const res = await createOrderAPI({
    deliveryTimeType: deliveryTimeType.value,
    payType: 1,
    payChannel: 1,
    buyerMessage: '',
    goods:checkInfo.value.goods.map((item) => {return {
      skuId:item.skuId,
      count:item.count
    }}),
    addressId: curAddress.value.id
  })
  orderId.value = res.result.id
  router.push({path:'/pay',query:{id:orderId.value}})
  cartStore.getcartList()
}
const deliveryTimeType = ref(1)

const regionCodes = ref([])
// regionCodes = ['110000', '110100', '110101']
const form = ref({
  receiver: '',        // 收货人姓名
  contact: '',         // 联系方式（手机号）
  provinceCode: '',    // 省编码
  cityCode: '',        // 市编码
  countyCode: '',      // 区编码
  address: '',         // 详细地址
  postalCode: '038100',      // 邮政编码
  addressTags: '1',     // 地址标签（逗号分割）
  isDefault: 1,         // 0是默认，1不是
  fullLocation: ''     // 完整地址（提交前生成）
})

const formRef = ref(null)
/* 手机号正则校验 */
const validatePhone = (rule, value, callback) => {
  const phoneReg = /^1[3-9]\d{9}$/
  if (!value) {
    callback(new Error('请输入手机号'))
  } else if (!phoneReg.test(value)) {
    callback(new Error('手机号格式不正确'))
  } else {
    callback()
  }
}
const rules = {
  receiver: [
    { required: true, message: '请输入收货人姓名', trigger: 'blur' }
  ],
  contact: [
    { validator: validatePhone, trigger: 'blur' }
  ],
  regionCodes: [
    { required: true, message: '请选择所在地区', trigger: 'change' }
  ],
  address: [
    { required: true, message: '请输入详细地址', trigger: 'blur' }
  ]
}
const regionOptions = regionData
const submitAddress =  () => {
  formRef.value.validate( async (valid) => {
    if (!valid) return
    // 拆分省市区编码
    const [provinceCode, cityCode, countyCode] = regionCodes.value

    form.value.provinceCode = provinceCode
    form.value.cityCode = cityCode
    form.value.countyCode = countyCode

    // 生成完整地址
    form.value.fullLocation =
      getRegionLabel(regionCodes.value, regionOptions) + form.value.address

    // isDefault：switch 是 true / false，要转成 0 / 1
    form.value.isDefault = 1
    // 提交添加地址请求
    await addAddressAPI(form.value)
    addFlag.value = false
    ElMessage.success('地址添加成功')
    // 重置表单
    formRef.value.resetFields()
    // 重置级联选择器
    regionCodes.value = []
    getCheckout()
  })
}
// 根据省市区编码获取文字标签 获得完整地址
const getRegionLabel = (codes, options) => {
  const labels = []
  let current = options

  codes.forEach(code => {
    const item = current.find(i => i.value === code)
    if (item) {
      labels.push(item.label)
      current = item.children || []
    }
  })

  return labels.join('')
}
const deleteAddress = async(item) => {
  await deleteAddressAPI(item.id)
  ElMessage.success('地址删除成功')
  // 如果删除的是当前选中的地址，则清空
  if (curAddress.value.id === item.id) {
    curAddress.value = null
  }
  getCheckout()
}
const editDialogVisible = ref(false)
const editFormRef = ref(null)

const editForm = ref({
  id: '',
  receiver: '',
  contact: '',
  provinceCode: '',
  cityCode: '',
  countyCode: '',
  address: '',
  postalCode: '',
  addressTags: '',
  isDefault: 1
})

const editRegionCodes = ref([])
const editAddress = (item) => {
  editForm.value = {
    id: item.id,
    receiver: item.receiver,
    contact: item.contact,
    address: item.address,
    postalCode: item.postalCode,
    addressTags: item.addressTags,
    isDefault: item.isDefault
  }

  editRegionCodes.value = [
    item.provinceCode,
    item.cityCode,
    item.countyCode
  ]

  editDialogVisible.value = true
}
const submitEditAddress = () => {
  editFormRef.value.validate(async (valid) => {
    if (!valid) return
    if(editForm.value.isDefault === 0){
      editForm.value.isDefault = 0
    }
    const [provinceCode, cityCode, countyCode] = editRegionCodes.value

    editForm.value.provinceCode = provinceCode
    editForm.value.cityCode = cityCode
    editForm.value.countyCode = countyCode

    editForm.value.fullLocation =
      getRegionLabel(editRegionCodes.value, regionOptions)

    await editAddressAPI(editForm.value.id,editForm.value)

    ElMessage.success('地址修改成功')
    getCheckout()
    editDialogVisible.value = false
  })
}

</script>

<template>
  <div class="xtx-pay-checkout-page">
    <div class="container">
      <div class="wrapper">
        <!-- 收货地址 -->
        <h3 class="box-title">收货地址</h3>
        <div class="box-body">
          <div class="address">
            <div class="text">
              <div class="none" v-if="!curAddress">您需要先添加收货地址才可提交订单。</div>
              <ul v-else>
                <li><span>收<i />货<i />人：</span>{{ curAddress.receiver }}</li>
                <li><span>联系方式：</span>{{ curAddress.contact }}</li>
                <li><span>收货地址：</span>{{ getFullAddress(curAddress) }}</li>
              </ul>
            </div>
            <div class="action">
              <el-button size="large" @click="showDialog = true">切换地址</el-button>
              <el-button size="large" @click="addFlag = true">添加地址</el-button>
            </div>
          </div>
        </div>
        <!-- 商品信息 -->
        <h3 class="box-title">商品信息</h3>
        <div class="box-body">
          <table class="goods">
            <thead>
              <tr>
                <th width="520">商品信息</th>
                <th width="170">单价</th>
                <th width="170">数量</th>
                <th width="170">小计</th>
                <th width="170">实付</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="i in checkInfo.goods" :key="i.id">
                <td>
                  <a href="javascript:;" class="info">
                    <img :src="i.picture" alt="">
                    <div class="right">
                      <p>{{ i.name }}</p>
                      <p>{{ i.attrsText }}</p>
                    </div>
                  </a>
                </td>
                <td>&yen;{{ i.price }}</td>
                <td>{{ i.count }}</td>
                <td>&yen;{{ i.totalPrice }}</td>
                <td>&yen;{{ i.totalPayPrice }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <!-- 配送时间 -->
        <h3 class="box-title">配送时间</h3>
        <!-- <div class="box-body">
          <a class="my-btn active" href="javascript:;">不限送货时间：周一至周日</a>
          <a class="my-btn" href="javascript:;">工作日送货：周一至周五</a>
          <a class="my-btn" href="javascript:;">双休日、假日送货：周六至周日</a>
        </div> -->
        <div class="box-body">
          <a
            href="javascript:;"
            class="my-btn"
            :class="{ active: deliveryTimeType === 1 }"
            @click="deliveryTimeType = 1"
          >
            不限送货时间：周一至周日
          </a>

          <a
            href="javascript:;"
            class="my-btn"
            :class="{ active: deliveryTimeType === 2 }"
            @click="deliveryTimeType = 2"
          >
            工作日送货：周一至周五
          </a>

          <a
            href="javascript:;"
            class="my-btn"
            :class="{ active: deliveryTimeType === 3 }"
            @click="deliveryTimeType = 3"
          >
            双休日、假日送货：周六至周日
          </a>
        </div>

        <!-- 支付方式 -->
        <h3 class="box-title">支付方式</h3>
        <div class="box-body">
          <a class="my-btn active" href="javascript:;">在线支付</a>
          <a class="my-btn" href="javascript:;">货到付款</a>
          <span style="color:#999">货到付款需付5元手续费</span>
        </div>
        <!-- 金额明细 -->
        <h3 class="box-title">金额明细</h3>
        <div class="box-body">
          <div class="total">
            <dl>
              <dt>商品件数：</dt>
              <dd>{{ checkInfo.summary?.goodsCount }}件</dd>
            </dl>
            <dl>
              <dt>商品总价：</dt>
              <dd>¥{{ checkInfo.summary?.totalPrice.toFixed(2) }}</dd>
            </dl>
            <dl>
              <dt>运<i></i>费：</dt>
              <dd>¥{{ checkInfo.summary?.postFee.toFixed(2) }}</dd>
            </dl>
            <dl>
              <dt>应付总额：</dt>
              <dd class="price">{{ checkInfo.summary?.totalPayPrice.toFixed(2) }}</dd>
            </dl>
          </div>
        </div>
        <!-- 提交订单 -->
        <div class="submit">
          <el-button type="primary" size="large" @click="createOrderId">提交订单</el-button>
        </div>
      </div>
    </div>
  </div>
  <!-- 切换地址 -->
   <el-dialog title="切换收货地址" width="30%" center v-model="showDialog">
      <div class="addressWrapper">
        <div class="text item" :class="{active:item.id === changeAddress.id}" v-for="item in checkInfo.userAddresses"  :key="item.id" @click="switchAddress(item)">
          <ul>
          <li><span>收<i />货<i />人：</span>{{ item.receiver }} </li>
          <li><span>联系方式：</span>{{ item.contact }}</li>
          <li><span>收货地址：</span>{{ getFullAddress(item) }}</li>
          </ul>
            <!-- 操作按钮 -->
          <div class="addr-actions" @click.stop>
            <el-button type="primary" size="small" @click="editAddress(item)">修改</el-button>
            <el-button type="danger" size="small" @click="deleteAddress(item)" class="addr-actions-button">删除</el-button>
          </div>
        </div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button>取消</el-button>
          <el-button type="primary" @click="confirm">确定</el-button>
        </span>
      </template>
    </el-dialog>

  <!-- 添加地址 -->
  <el-dialog
    title="新增收货地址"
    width="32%"
    center
    v-model="addFlag"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="0"
      class="addr-form-wrapper"
    >
      <ul class="addr-form-list">
        <!-- 收货人 -->
        <li class="addr-form-item">
          <span class="addr-label">收货人：</span>
          <el-form-item prop="receiver">
            <el-input
              v-model="form.receiver"
              placeholder="请输入收货人姓名"
            />
          </el-form-item>
        </li>

        <!-- 联系方式 -->
        <li class="addr-form-item">
          <span class="addr-label">联系方式：</span>
          <el-form-item prop="contact">
            <el-input
              v-model="form.contact"
              placeholder="请输入手机号"
              maxlength="11"
            />
          </el-form-item>
        </li>

        <!-- 地区 -->
        <li class="addr-form-item">
          <span class="addr-label">所在地区：</span>
          <el-form-item prop="region">
            <el-cascader
              v-model="regionCodes"
              :options="regionOptions"
              placeholder="请选择省 / 市 / 区"
              clearable
              style="width: 100%"
            />
          </el-form-item>
        </li>

        <!-- 详细地址 -->
        <li class="addr-form-item">
          <span class="addr-label">详细地址：</span>
          <el-form-item prop="address">
            <el-input
              v-model="form.address"
              type="textarea"
              :rows="2"
              placeholder="请输入详细地址"
            />
          </el-form-item>
        </li>
      </ul>
    </el-form>

    <template #footer>
      <div class="addr-dialog-footer">
        <el-button @click="addFlag = false">取消</el-button>
        <el-button type="primary" @click="submitAddress">
          保存地址
        </el-button>
      </div>
    </template>
  </el-dialog>
  <!-- 编辑地址 -->

<el-dialog
  title="修改收货地址"
  width="32%"
  center
  v-model="editDialogVisible"
  destroy-on-close
>
  <el-form
    ref="editFormRef"
    :model="editForm"
    :rules="rules"
    label-width="0"
    class="addr-form-wrapper"
  >
    <ul class="addr-form-list">
      <!-- 收货人 -->
      <li class="addr-form-item">
        <span class="addr-label">收货人：</span>
        <el-form-item prop="receiver">
          <el-input
            v-model="editForm.receiver"
            placeholder="请输入收货人姓名"
          />
        </el-form-item>
      </li>

      <!-- 联系方式 -->
      <li class="addr-form-item">
        <span class="addr-label">联系方式：</span>
        <el-form-item prop="contact">
          <el-input
            v-model="editForm.contact"
            placeholder="请输入手机号"
            maxlength="11"
          />
        </el-form-item>
      </li>

      <!-- 所在地区 -->
      <li class="addr-form-item">
        <span class="addr-label">所在地区：</span>
        <el-form-item prop="region">
          <el-cascader
            v-model="editRegionCodes"
            :options="regionOptions"
            placeholder="请选择省 / 市 / 区"
            clearable
            style="width: 100%"
          />
        </el-form-item>
      </li>

      <!-- 详细地址 -->
      <li class="addr-form-item">
        <span class="addr-label">详细地址：</span>
        <el-form-item prop="address">
          <el-input
            v-model="editForm.address"
            type="textarea"
            :rows="2"
            placeholder="请输入详细地址"
          />
        </el-form-item>
      </li>
    </ul>
  </el-form>

  <template #footer>
    <div class="addr-dialog-footer">
      <el-button @click="editDialogVisible = false">取消</el-button>
      <el-button type="primary" @click="submitEditAddress">
        确认修改
      </el-button>
    </div>
  </template>
</el-dialog>


</template>

<style scoped lang="scss">
.xtx-pay-checkout-page {
  margin-top: 20px;

  .wrapper {
    background: #fff;
    padding: 0 20px;

    .box-title {
      font-size: 16px;
      font-weight: normal;
      padding-left: 10px;
      line-height: 70px;
      border-bottom: 1px solid #f5f5f5;
    }

    .box-body {
      padding: 20px 0;
    }
  }
}

.address {
  border: 1px solid #f5f5f5;
  display: flex;
  align-items: center;

  .text {
    flex: 1;
    min-height: 90px;
    display: flex;
    align-items: center;

    .none {
      line-height: 90px;
      color: #999;
      text-align: center;
      width: 100%;
    }

    >ul {
      flex: 1;
      padding: 20px;

      li {
        line-height: 30px;

        span {
          color: #999;
          margin-right: 5px;

          >i {
            width: 0.5em;
            display: inline-block;
          }
        }
      }
    }

    >a {
      color: $xtxColor;
      width: 160px;
      text-align: center;
      height: 90px;
      line-height: 90px;
      border-right: 1px solid #f5f5f5;
    }
  }

  .action {
    width: 420px;
    text-align: center;

    .btn {
      width: 140px;
      height: 46px;
      line-height: 44px;
      font-size: 14px;

      &:first-child {
        margin-right: 10px;
      }
    }
  }
}

.goods {
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;

  .info {
    display: flex;
    text-align: left;

    img {
      width: 70px;
      height: 70px;
      margin-right: 20px;
    }

    .right {
      line-height: 24px;

      p {
        &:last-child {
          color: #999;
        }
      }
    }
  }

  tr {
    th {
      background: #f5f5f5;
      font-weight: normal;
    }

    td,
    th {
      text-align: center;
      padding: 20px;
      border-bottom: 1px solid #f5f5f5;

      &:first-child {
        border-left: 1px solid #f5f5f5;
      }

      &:last-child {
        border-right: 1px solid #f5f5f5;
      }
    }
  }
}

.my-btn {
  width: 228px;
  height: 50px;
  border: 1px solid #e4e4e4;
  text-align: center;
  line-height: 48px;
  margin-right: 25px;
  color: #666666;
  display: inline-block;

  &.active,
  &:hover {
    border-color: $xtxColor;
  }
}

.total {
  dl {
    display: flex;
    justify-content: flex-end;
    line-height: 50px;

    dt {
      i {
        display: inline-block;
        width: 2em;
      }
    }

    dd {
      width: 240px;
      text-align: right;
      padding-right: 70px;

      &.price {
        font-size: 20px;
        color: $priceColor;
      }
    }
  }
}

.submit {
  text-align: right;
  padding: 60px;
  border-top: 1px solid #f5f5f5;
}


.addressWrapper {
  max-height: 500px;
  overflow-y: auto;
  padding: 10px 0;
}

// 注意：把 .addr-actions 从 .addressWrapper 内部嵌套中移出，避免样式失效
// 右侧修改 / 删除 按钮组
.addr-actions {
  position: absolute; /* **恢复：** 使用绝对定位 */
  right: 16px;       /* **恢复：** 定位到右侧 */
  top: 50%;          /* **恢复：** 定位到垂直中心线 */
  transform: translateY(-50%); /* **恢复：** 向上偏移自身高度的50%，实现垂直居中 */

  display: flex;
  flex-direction: column; /* 使按钮垂直堆叠 */
  justify-content: center; /* **新增：** 确保按钮在 flex 容器内部居中 */
  gap: 10px; /* 按钮之间的间距 */
  align-items: center; /* 按钮水平居中 */
}

.addr-actions .el-button {
  width: 64px; /* 固定按钮宽度，保证两个按钮大小一致 */
  height: 30px; /* 固定按钮高度，垂直对齐基础 */
  padding: 0 !important; /* 清除 Element Plus 按钮默认内边距 */
  font-size: 13px;
  display: flex;
  align-items: center; /* 按钮内部文字垂直居中 */
  justify-content: center; /* 按钮内部文字水平居中 */
  border-radius: 4px;
  line-height: 30px;
  border: none; /* 清除默认边框（可选，根据你的项目风格调整） */
}
.addr-actions-button{
  margin-left: 0px; /* 删除左侧外边距，确保按钮垂直对齐 */
}

.text {
  flex: 1;
  min-height: 90px;
  display: flex;
  align-items: center;

  &.item {
    border: 1px solid #f5f5f5;
    margin-bottom: 10px;
    cursor: pointer;
    position: relative; /* 关键：作为 .addr-actions 绝对定位的基准 */
    padding-right: 80px; /* 预留右侧按钮空间，避免文字被遮挡 */

    &.active,
    &:hover {
      border-color: $xtxColor;
      background-color: rgba($xtxColor, 0.5);
    }

    >ul {
      padding: 10px;
      font-size: 14px;
      line-height: 30px;
      margin: 0; /* 清除 ul 默认外边距，避免布局错乱 */
      list-style: none; /* 清除 ul 默认列表样式 */
    }
  }
}

// 对话框底部按钮样式优化（可选，提升整体美观）
.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
.addr-form-wrapper {
  padding: 10px 20px;
}

.addr-form-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.addr-form-item {
  display: flex;
  align-items: center;
  margin-bottom: 18px;
}

.addr-form-item:last-child {
  margin-bottom: 0;
}

.addr-label {
  display: inline-block;
  width: 90px;
  text-align: right;
  margin-right: 12px;
  font-size: 14px;
  color: #606266;
}

.addr-form-item .el-input,
.addr-form-item .el-cascader {
  flex: 1;
}

.addr-switch {
  align-items: center;
}

/* footer */
.addr-dialog-footer {
  text-align: right;
}

</style>
