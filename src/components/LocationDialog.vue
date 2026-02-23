<template>
  <el-dialog
    title="占用库位"
    :visible.sync="dialogVisible"
    width="400px"
    :close-on-click-modal="false"
    @close="handleClose"
    v-loading="submitLoading"
  >
    <el-form :model="form" label-width="80px" ref="formRef" >
      <el-form-item
        label="选择商品"
        prop="goodsName"
        :rules="[
          { required: true, message: '请选择商品', trigger: 'change' }
        ]"
      >
        <!-- 支持搜索过滤的下拉框（加分项） -->
        <el-select
          v-model="form.goodsName"
          filterable
          placeholder="请选择或搜索商品"
          style="width: 100%;"
        >
          <el-option
            v-for="item in goodsList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
    </el-form>

    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button
        type="primary"
        @click="handleConfirm"
        
      >
        确认
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
export default {
  name: 'LocationDialog',
  data() {
    return {
      // 弹窗显示状态
      dialogVisible: false,
      // 表单数据
      form: {
        goodsName: ''
      },
      // 提交loading状态（加分项）
      submitLoading: false,
      // 商品列表
      goodsList: [
        { label: '商品A', value: '商品A' },
        { label: '商品B', value: '商品B' },
        { label: '商品C', value: '商品C' },
        { label: '商品D', value: '商品D' },
        { label: '商品E', value: '商品E' }
      ]
    }
  },
  methods: {
    // 打开弹窗
    open() {
      // 重置表单
      this.$nextTick(() => {

        try{
           this.$refs.formRef.resetFields()
            this.form.goodsName = ''
            this.submitLoading = false
        }catch(e){
            console.log();
        }
      })
      this.dialogVisible = true
    },

    // 关闭弹窗
    handleClose() {
      this.dialogVisible = false
    },

    // 确认提交
    async handleConfirm() {
      try {
        // 表单验证
        await this.$refs.formRef.validate()
        this.submitLoading = true
        // 模拟异步提交（延迟500ms）
        setTimeout(() => {
          // 触发父组件的确认事件
          this.$emit('confirm', this.form.goodsName)
          this.submitLoading = false
          this.dialogVisible = false
        }, 500)
      } catch (err) {
        this.$message.warning('请完成表单验证后提交')
      }
    }
  }
}
</script>

<style scoped>
.dialog-footer {
  text-align: right;
}
</style>